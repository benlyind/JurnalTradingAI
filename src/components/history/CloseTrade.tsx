"use client";

import { useState } from "react";
import { TradeDialog } from "../trade-dialog";
import { Trades } from "@/types";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { CustomButton } from "../CustomButton";

interface CloseTradeProps {
    trade: Trades;
}

export default function CloseTrade({ trade }: CloseTradeProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <CustomButton isBlack={false}>
                    Close
                </CustomButton>
            </SheetTrigger>
            <SheetContent className="">
                <TradeDialog
                    editMode={true}
                    existingTrade={trade}
                    day={undefined}
                    initialTab="close-details"
                    onRequestClose={() => setIsOpen(false)}
                />
            </SheetContent>
        </Sheet>
    );
}
