import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { newTradeFormSchema } from "@/zodSchema/schema";

/**
 * Auto-calculate P&L (result) when closing a trade
 * Calculates based on position type (buy/sell) and price difference
 * Includes entry and exit fees for accurate P&L tracking
 * Uses 500ms debouncing to wait for user to finish typing
 *
 * Formula:
 * - Long (buy): P&L = (Exit Price - Entry Price) × Quantity - Entry Fee - Exit Fee
 * - Short (sell): P&L = (Entry Price - Exit Price) × Quantity - Entry Fee - Exit Fee
 */
export const useAutoCalcCloseFields = (
    form: UseFormReturn<z.infer<typeof newTradeFormSchema>>
) => {
    const entryPrice = form.watch("entryPrice");
    const sellPrice = form.watch("sellPrice");
    const quantity = form.watch("quantity");
    const quantitySold = form.watch("quantitySold");
    const positionType = form.watch("positionType");
    const entryFee = form.watch("entryFee");
    const exitFee = form.watch("exitFee");
    const totalExitCost = form.watch("totalExitCost");

    useEffect(() => {
        // Debounce: wait 500ms after user stops typing
        const timeoutId = setTimeout(() => {
            // Calculate totalExitCost if sellPrice and quantitySold are present
            // Formula: totalExitCost = (sellPrice × quantitySold) - exitFee
            if (sellPrice && quantitySold) {
                const sell = Number(sellPrice);
                const qtySold = Number(quantitySold);
                const exitFeeNum = Number(exitFee || 0);

                if (!isNaN(sell) && !isNaN(qtySold)) {
                    // Only calculate if totalExitCost is empty (don't override manual entry)
                    const currentExitCost = form.getValues("totalExitCost");
                    if (!currentExitCost || currentExitCost.trim() === "") {
                        const calculatedExitCost = (sell * qtySold) - exitFeeNum;
                        form.setValue("totalExitCost", calculatedExitCost.toFixed(2));
                    }
                }
            }

            // Get current result value to check if user manually edited it
            const currentResult = form.getValues("result");

            // Don't override if user has manually entered a result
            if (currentResult && currentResult.trim() !== "") {
                return;
            }

            // Only calculate if all required fields are present
            // Use quantitySold if available, fallback to quantity
            const qtyToUse = quantitySold || quantity;
            if (!entryPrice || !sellPrice || !qtyToUse || !positionType) {
                return;
            }

            const entry = Number(entryPrice);
            const sell = Number(sellPrice);
            const qty = Number(qtyToUse);
            const entryFeeNum = Number(entryFee || 0);
            const exitFeeNum = Number(exitFee || 0);

            // Validate all are valid numbers
            if (isNaN(entry) || isNaN(sell) || isNaN(qty)) {
                return;
            }

            let pnl: number;
            if (positionType === "buy") {
                // Long position: profit when price goes up
                pnl = (sell - entry) * qty - entryFeeNum - exitFeeNum;
            } else {
                // Short position: profit when price goes down
                pnl = (entry - sell) * qty - entryFeeNum - exitFeeNum;
            }

            // Set calculated value
            form.setValue("result", pnl.toFixed(2));
        }, 500); // Wait 500ms after last change

        // Cleanup: cancel previous timeout on each change
        return () => clearTimeout(timeoutId);
    }, [entryPrice, sellPrice, quantity, quantitySold, positionType, entryFee, exitFee, totalExitCost, form]);
};
