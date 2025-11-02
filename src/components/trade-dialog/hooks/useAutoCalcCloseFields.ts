import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { newTradeFormSchema } from "@/zodSchema/schema";

/**
 * Auto-calculate P&L (result) when closing a trade
 * Calculates based on position type (buy/sell) and price difference
 * Uses 500ms debouncing to wait for user to finish typing
 *
 * Formula:
 * - Long (buy): P&L = (Exit Price - Entry Price) × Quantity
 * - Short (sell): P&L = (Entry Price - Exit Price) × Quantity
 */
export const useAutoCalcCloseFields = (
    form: UseFormReturn<z.infer<typeof newTradeFormSchema>>
) => {
    const entryPrice = form.watch("entryPrice");
    const sellPrice = form.watch("sellPrice");
    const quantity = form.watch("quantity");
    const positionType = form.watch("positionType");

    useEffect(() => {
        // Debounce: wait 500ms after user stops typing
        const timeoutId = setTimeout(() => {
            // Get current result value to check if user manually edited it
            const currentResult = form.getValues("result");

            // Don't override if user has manually entered a result
            if (currentResult && currentResult.trim() !== "") {
                return;
            }

            // Only calculate if all required fields are present
            if (!entryPrice || !sellPrice || !quantity || !positionType) {
                return;
            }

            const entry = Number(entryPrice);
            const sell = Number(sellPrice);
            const qty = Number(quantity);

            // Validate all are valid numbers
            if (isNaN(entry) || isNaN(sell) || isNaN(qty)) {
                return;
            }

            let pnl: number;
            if (positionType === "buy") {
                // Long position: profit when price goes up
                pnl = (sell - entry) * qty;
            } else {
                // Short position: profit when price goes down
                pnl = (entry - sell) * qty;
            }

            // Set calculated value
            form.setValue("result", pnl.toFixed(2));
        }, 500); // Wait 500ms after last change

        // Cleanup: cancel previous timeout on each change
        return () => clearTimeout(timeoutId);
    }, [entryPrice, sellPrice, quantity, positionType, form]);
};
