"use client";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import dayjs from "dayjs";
import { Controller, UseFormReturn } from "react-hook-form";
import { z } from "zod";

import { months } from "@/data/data";
import { newTradeFormSchema } from "@/zodSchema/schema";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../ui/select";
import { useAutoCalcOpenFields } from "./hooks/useAutoCalcOpenFields";
import { useRiskRewardCalculator } from "./hooks/useRiskRewardCalculator";

const instrumentLabels = ["Crypto", "Forex", "Stock", "Index", "Commodity", "Bond", "ETF", "Option", "Other"];

interface OpenDetailsTabProps {
    form: UseFormReturn<z.infer<typeof newTradeFormSchema>>;
    openDate: Date | undefined;
    setOpenDate: (date: Date | undefined) => void;
    symbolLabels: string[];
    day?: dayjs.Dayjs | undefined;
}

export const OpenDetailsTab = ({
    form,
    openDate,
    setOpenDate,
    symbolLabels,
    day
}: OpenDetailsTabProps) => {
    const { register, control, setValue, formState: { errors } } = form;

    // Auto-calculate the third field among entryPrice, quantity, totalCost
    useAutoCalcOpenFields(form);

    // Auto-calculate Risk/Reward ratio from entry, SL, TP
    useRiskRewardCalculator(form);

    const riskRewardRatio = form.watch("riskRewardRatio");

    return (
        <div className="flex flex-col gap-4 pb-20 md:pb-24">
            {/* Date and Time Section */}
            <div className="mb-2 flex gap-4">
                <div className="flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="close-time" className="mb-1">
                            Open date:
                        </Label>
                        {errors.openDate && (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.openDate.message}
                            </span>
                        )}
                    </div>

                    {day == undefined ? (
                        <Controller
                            name="openDate"
                            control={control}
                            render={({ field }) => (
                                <Popover modal={true}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className="justify-start text-left font-normal max-md:text-[.75rem]">
                                            <CalendarIcon />
                                            {openDate ? (
                                                format(openDate, "dd MMM yyyy")
                                            ) : (
                                                <span className="dark:text-text-secondary">Pick a date</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent>
                                        <Calendar
                                            mode="single"
                                            selected={openDate}
                                            onSelect={(date) => {
                                                setOpenDate(date);
                                                field.onChange(date?.toISOString());
                                            }}
                                            defaultMonth={new Date()}
                                        />
                                    </PopoverContent>
                                </Popover>
                            )}
                        />
                    ) : (
                        <Input
                            disabled
                            className="max-md:text-[.75rem]"
                            placeholder={`${day.date()} ${months[day.month()].slice(0, 3)} ${day.year()}`}
                        />
                    )}
                </div>
                <div className="flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="open-time" className="mb-1">
                            Open time:
                        </Label>
                        <span className="text-[.75rem] text-neutral-500 dark:text-text-secondary">
                            (default time)
                        </span>
                    </div>
                    <Input
                        type="time"
                        id="open-time"
                        className="w-full"
                        {...register("openTime")}
                    />
                </div>
            </div>

            {/* Symbol Name Section */}
            <div className="mb-2 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                    <Label htmlFor="symbolName" className="mb-1">
                        Symbol:
                    </Label>

                    {errors.symbolName ? (
                        <span className="mb-1 text-[.75rem] text-red-500">
                            {errors.symbolName.message}
                        </span>
                    ) : (
                        <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                            (e.g. Bitcoin or BTC)
                        </span>
                    )}
                </div>
                <Controller
                    name="symbolName"
                    control={control}
                    render={({ field }) => (
                        <div className="flex gap-2">
                            <Input
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Type manually"
                                type="text"
                                className="w-2/3 max-md:text-[.75rem]"
                            />
                            <Select onValueChange={field.onChange}>
                                <SelectTrigger className="w-1/3">
                                    <div className="text-zinc-500">
                                        Or select
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        {symbolLabels.map((label) => (
                                            <SelectItem key={label} value={label}>
                                                {label}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                />
            </div>

            {/* Instrument Name Section */}
            <div className="flex gap-2">

                <div className="mb-2 flex flex-col gap-1 flex-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="instrumentName" className="mb-1">
                            Instrument:
                        </Label>

                        {errors.instrumentName ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.instrumentName.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (e.g. Crypto or Forex)
                            </span>
                        )}
                    </div>
                    <Controller
                        name="instrumentName"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select instrument" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            {instrumentLabels.map((label) => (
                                                <SelectItem key={label} value={label}>
                                                    {label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    />
                </div>
                <div className="mb-2 flex flex-col flex-1">
                    <div className="flex items-center justify-between">
                        <Label className="mb-1">Position type:</Label>
                        {errors.positionType ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.positionType.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Click to change)
                            </span>
                        )}
                    </div>
                    <Controller
                        name="positionType"
                        control={control}
                        render={({ field }) => (
                            <div
                                className={`h-[40px] ${field.value === "buy" ? "bg-buy" : "bg-sell"
                                    } rounded-md cursor-pointer flex-center`}
                                onClick={() =>
                                    field.value === "buy"
                                        ? setValue("positionType", "sell")
                                        : setValue("positionType", "buy")
                                }>
                                <p className="text-white">
                                    {field.value === "buy" ? "Buy" : "Sell"}
                                </p>
                            </div>
                        )}
                    />
                </div>
            </div>

            {/* Position Type Section */}
            <div className="flex gap-2">


                <div className="mb-2 flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="deposit" className="mb-1">
                            Amount (Capital):
                        </Label>
                        {errors.deposit ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.deposit.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Capital to use)
                            </span>
                        )}
                    </div>
                    <Input
                        type="number"
                        step="any"
                        id="deposit"
                        placeholder="e.g., 1000"
                        className="w-full max-md:text-[.75rem]"
                        {...register("deposit")}
                    />
                </div>
                <div className="mb-2 flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="entryPrice" className="mb-1">
                            Entry price:
                        </Label>
                        {errors.entryPrice ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.entryPrice.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Only num.)
                            </span>
                        )}
                    </div>
                    <Input
                        type="number"
                        id="entryPrice"
                        step="any"
                        className="w-full max-md:text-[.75rem]"
                        {...register("entryPrice")}
                    />
                </div>
            </div>

            {/* Risk Management Section - Stop Loss & Take Profit */}
            <div className="flex gap-2">
                <div className="mb-2 flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="stopLoss" className="mb-1">
                            Stop Loss:
                        </Label>
                        {errors.stopLoss ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.stopLoss.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Optional)
                            </span>
                        )}
                    </div>
                    <Input
                        type="number"
                        id="stopLoss"
                        step="any"
                        placeholder="Enter SL price"
                        className="w-full max-md:text-[.75rem]"
                        {...register("stopLoss")}
                    />
                </div>
                <div className="mb-2 flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="takeProfit" className="mb-1">
                            Take Profit:
                        </Label>
                        {errors.takeProfit ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.takeProfit.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Optional)
                            </span>
                        )}
                    </div>
                    <Input
                        type="number"
                        id="takeProfit"
                        step="any"
                        placeholder="Enter TP price"
                        className="w-full max-md:text-[.75rem]"
                        {...register("takeProfit")}
                    />
                </div>
            </div>

            {/* Risk/Reward Ratio Display */}
            {riskRewardRatio && (
                <div className="mb-2 flex flex-col gap-1">
                    <Label className="mb-1">Risk/Reward Ratio:</Label>
                    <div className={`h-[40px] rounded-md flex items-center px-3 ${
                        riskRewardRatio.includes("Invalid")
                            ? "bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-700"
                            : "bg-green-100 dark:bg-green-900/20 border border-green-300 dark:border-green-700"
                    }`}>
                        <p className={`font-semibold ${
                            riskRewardRatio.includes("Invalid")
                                ? "text-red-700 dark:text-red-300"
                                : "text-green-700 dark:text-green-300"
                        }`}>
                            {riskRewardRatio}
                        </p>
                    </div>
                </div>
            )}

            {/* Quantity and Entry Fee Section */}
            <div className="flex gap-2">
                <div className="mb-2 flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="quantity" className="mb-1">
                            Quantity:
                        </Label>
                        {errors.quantity ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.quantity.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Auto-calculated)
                            </span>
                        )}
                    </div>
                    <Input
                        type="number"
                        id="quantity"
                        step="any"
                        placeholder="Will be calculated automatically"
                        className="w-full max-md:text-[.75rem]"
                        {...register("quantity")}
                    />
                </div>
                <div className="mb-2 flex flex-col flex-1 gap-1">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="entryFee" className="mb-1">
                            Entry Fee:
                        </Label>
                        {errors.entryFee ? (
                            <span className="mb-1 text-[.75rem] text-red-500">
                                {errors.entryFee.message}
                            </span>
                        ) : (
                            <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                                (Optional)
                            </span>
                        )}
                    </div>
                    <Input
                        type="number"
                        id="entryFee"
                        step="any"
                        placeholder="e.g., 0.35"
                        className="w-full max-md:text-[.75rem]"
                        {...register("entryFee")}
                    />
                </div>
            </div>

            {/* Total Entry Cost Section */}
            <div className="mb-2 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                    <Label htmlFor="totalCost" className="mb-1">
                        Total Entry Cost (incl. fees):
                    </Label>
                    <span className="mb-1 text-[.75rem] text-neutral-500 dark:text-neutral-400">
                        (Auto-calculated)
                    </span>
                </div>
                <Input
                    type="text"
                    id="totalCost"
                    disabled
                    placeholder="Will be calculated automatically"
                    className="w-full max-md:text-[.75rem] bg-gray-50 dark:bg-bg-secondary cursor-not-allowed"
                    value={form.watch("totalCost") ? Number(form.watch("totalCost")).toFixed(2) : ""}
                />
            </div>

            {/* Notes Section */}
            <div className="mb-4 flex flex-col gap-1">
                <Label htmlFor="notes" className="mb-1">
                    Notes (optional):
                </Label>
                <textarea
                    id="notes"
                    rows={2}
                    className="w-full outline-none rounded-md border border-zinc-200 dark:border-border bg-transparent dark:bg-bg-tertiary px-3 py-1 resize-none text-base md:text-sm dark:text-text-primary dark:placeholder:text-text-secondary focus:ring-1 focus:ring-zinc-950 dark:focus:ring-zinc-300"
                    {...register("notes")}
                />
            </div>
        </div>
    );
};