"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { ReactNode, useEffect, useState } from "react";
import { Toaster } from "sonner";
import Image from "next/image";
import { SiClaude } from "react-icons/si";
import MobileNavigation from "@/components/MobileNavigation";
import { useAppDispatch } from "@/redux/store";
import {
    setInitialMonthViewSummary,
    setInitialTotalOfParticularYearSummary,
    setInitialYearViewSummary,
    setListOfTrades,
    setTradeDetailsForEachDay,
} from "@/redux/slices/tradeRecordsSlice";
import { setStrategyState } from "@/redux/slices/strategySlice";
import { Trades } from "@/types";
import { Strategy } from "@/types/strategies.types";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { BsJournalCheck } from "react-icons/bs";
import { LuChartSpline } from "react-icons/lu";
import { VscHistory } from "react-icons/vsc";
import { PiStrategyLight } from "react-icons/pi";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { VscFolderLibrary } from "react-icons/vsc";

interface PrivateLayoutClientProps {
    children: ReactNode;
    initialTradeRecords: Trades[];
    initialStrategies: Strategy[];
    initialMonthViewTrades: { [key: string]: number };
    initialYearViewTrades: { [key: string]: number };
    initialParticularYearTrades: { [key: string]: number };
    initialTradeDetailsForEachDay: {
        [key: string]: {
            result: number;
            win: number;
            lost: number;
        };
    };
}

export default function PrivateLayoutClient({
    children,
    initialTradeRecords,
    initialStrategies,
    initialMonthViewTrades,
    initialYearViewTrades,
    initialParticularYearTrades,
    initialTradeDetailsForEachDay,
}: PrivateLayoutClientProps) {
    const { user } = useUser();
    const dispatch = useAppDispatch();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);

        if (initialTradeRecords?.length > 0) {
            dispatch(setListOfTrades(initialTradeRecords));
        }

        // Initialize strategies in Redux
        if (initialStrategies?.length > 0) {
            dispatch(setStrategyState(initialStrategies));
        }

        if (Object.keys(initialMonthViewTrades).length > 0) {
            dispatch(setInitialMonthViewSummary(initialMonthViewTrades));
        }

        if (Object.keys(initialYearViewTrades).length > 0) {
            dispatch(setInitialYearViewSummary(initialYearViewTrades));
        }

        if (Object.keys(initialParticularYearTrades).length > 0) {
            dispatch(
                setInitialTotalOfParticularYearSummary(
                    initialParticularYearTrades
                )
            );
        }
        if (Object.keys(initialTradeDetailsForEachDay).length > 0) {
            dispatch(setTradeDetailsForEachDay(initialTradeDetailsForEachDay));
        }
    }, [
        dispatch,
        initialTradeRecords,
        initialStrategies,
        initialMonthViewTrades,
        initialYearViewTrades,
        initialParticularYearTrades,
        initialTradeDetailsForEachDay,
    ]);

    const getUserDisplayName = () => {
        if (!user) return "";
        return (
            user.firstName ??
            (user.username ?? "").charAt(0).toLocaleUpperCase() +
            (user.username ?? "").slice(1)
        );
    };

    return (
        <>
            <Toaster position="top-right" richColors />
            <div className="flex flex-col h-svh md:h-screen bg-darkPrimary md:p-2">
                <header className="px-3 md:px-6 py-3 flex items-center justify-between bg-white dark:bg-bg-secondary md:rounded-t-3xl border-b md:border border-zinc-200 dark:border-border">
                    <MobileNavigation />
                    <div className="hidden md:flex gap-2 items-center">
                        <Image
                            src="/logo.svg"
                            alt="logo"
                            width={30}
                            height={30}
                        />
                        <p className="font-semibold text-[1rem] max-md:hidden dark:text-text-primary">
                            Journal
                        </p>

                        <p className="font-semibold text-[1rem] max-md:hidden dark:text-text-primary">
                            &
                        </p>
                        <SiClaude size={24} className="text-[#da7756]" />
                    </div>
                    <div className="hidden md:flex gap-4">
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem className="px-4 py-2 text-[.85rem] text-zinc-700 dark:text-text-primary rounded-md transition-colors hover:bg-zinc-100 dark:hover:bg-bg-elevated">
                                    <Link href="/private/calendar">
                                        Calendar{" "}
                                    </Link>
                                </NavigationMenuItem>
                                {/* <NavigationMenuItem className="px-4 py-2 text-[.85rem] text-zinc-700 dark:text-text-primary rounded-md transition-colors hover:bg-zinc-100 dark:hover:bg-bg-elevated">
                                    <Link href="/private/history">History</Link>
                                </NavigationMenuItem>
                                <NavigationMenuItem className="px-4 py-2 text-[.85rem] text-zinc-700 dark:text-text-primary rounded-md transition-colors hover:bg-zinc-100 dark:hover:bg-bg-elevated">
                                    <Link href="/private/statistics">
                                        Statistics
                                    </Link>
                                </NavigationMenuItem> */}
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="text-[.85rem] text-zinc-700 dark:text-text-primary">
                                        Analytics
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                                            <Link
                                                href="/private/history"
                                                className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <div className="flex gap-2 items-center dark:text-text-primary">
                                                    <VscHistory />
                                                    <h1>History</h1>
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Access your full trading
                                                    history, make edits or
                                                    deletions
                                                </span>
                                            </Link>
                                            <Link
                                                href="/private/strategies"
                                                className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <div className="flex gap-2 items-center dark:text-text-primary">
                                                    <PiStrategyLight />
                                                    <h1>Strategies</h1>
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Create custom strategies to
                                                    help you stay in control.
                                                </span>
                                            </Link>
                                            <Link
                                                href="/private/statistics"
                                                className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <div className="flex gap-2 items-center dark:text-text-primary">
                                                    <LuChartSpline />
                                                    <h1>Statistics</h1>
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Detailed charts that show
                                                    your performance
                                                </span>
                                            </Link>
                                            <li className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md">
                                                <div className="flex gap-4 items-center">
                                                    <div className="flex gap-2 items-center dark:text-text-primary">
                                                        <BsJournalCheck />
                                                        <h1>Journal</h1>
                                                    </div>
                                                    <span className="text-[.8rem] bg-gradient-to-r from-emerald-400 to-blue-300 text-transparent bg-clip-text">
                                                        Coming soon...
                                                    </span>
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Journal your thoughts.
                                                    Summarize your days, weeks,
                                                    and months.
                                                </span>
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="text-[.85rem] text-zinc-700 dark:text-text-primary">
                                        Trade AI
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                                            <li className="row-span-3">
                                                <NavigationMenuLink asChild>
                                                    <div className="test flex h-full w-full select-none flex-col justify-end rounded-md p-6">
                                                        <div className="mb-2 mt-4 text-lg text-white">
                                                            Trade AI
                                                        </div>
                                                        <p className="leading-5 text-[.85rem] text-zinc-100">
                                                            Powerful tool to
                                                            improve your results
                                                            with AI. Powered by
                                                            Claude 3.7 Sonnet.
                                                        </p>
                                                    </div>
                                                </NavigationMenuLink>
                                            </li>
                                            <li className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <Link href="/private/tradeAI">
                                                    <div className="flex gap-2 items-center dark:text-text-primary">
                                                        <SiClaude className="text-[#da7756]" />
                                                        <h1>Trade AI</h1>
                                                    </div>
                                                    <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                        Generate an AI-powered
                                                        report.
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <Link href="/private/tokens">
                                                    <div className="flex gap-2 items-center dark:text-text-primary">
                                                        <RiMoneyDollarCircleLine />
                                                        <h1>Tokens</h1>
                                                    </div>
                                                    <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                        Get more tokens.
                                                    </span>
                                                </Link>
                                            </li>
                                            <li className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <Link href="/private/reports-history">
                                                    <div className="flex gap-2 items-center dark:text-text-primary">
                                                        <VscFolderLibrary />
                                                        <h1>Archive</h1>
                                                    </div>
                                                    <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                        View the history of your
                                                        reports.
                                                    </span>
                                                </Link>
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger className="text-[.85rem] text-zinc-700 dark:text-text-primary">
                                        Ecosystem
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                                            <Link
                                                href="https://www.investsquid.com"
                                                target="_blank"
                                                className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md cursor-pointer">
                                                <div className="flex gap-4 items-center dark:text-text-primary">
                                                    <h1>AI Investor</h1>
                                                    <ExternalLink className="h-4" />
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Use AI and advanced
                                                    algorithms to pick the right
                                                    investments
                                                </span>
                                            </Link>

                                            <Link
                                                href="/private/feedback"
                                                className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md">
                                                <div className="flex gap-2 items-center dark:text-text-primary">
                                                    <h1>Feedback</h1>
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Help us improve the app.
                                                </span>
                                            </Link>
                                            <Link
                                                href="https://github.com/Bilovodskyi/ai-trade-journal"
                                                target="_blank"
                                                className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md">
                                                <div className="flex gap-2 items-center dark:text-text-primary">
                                                    <h1>Give a ⭐ on GitHub</h1>
                                                    <FaGithub />
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Support the project — give
                                                    it a star on GitHub.
                                                </span>
                                            </Link>
                                            <li className="hover:bg-zinc-100 dark:hover:bg-bg-elevated px-3 py-2 rounded-md">
                                                <div className="flex gap-4 items-center">
                                                    <h1 className="dark:text-text-primary">Articles</h1>
                                                    <span className="text-[.8rem] bg-gradient-to-r from-emerald-400 to-blue-300 text-transparent bg-clip-text">
                                                        Coming soon...
                                                    </span>
                                                </div>
                                                <span className="leading-none text-[.85rem] text-zinc-400 dark:text-text-secondary">
                                                    Learn and share your
                                                    knowledge with others.
                                                </span>
                                            </li>
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    <div className="flex items-center gap-4 text-sm dark:text-text-primary">
                        {isMounted ? (
                            <>
                                Hi, {getUserDisplayName()}
                                <UserButton />
                            </>
                        ) : (
                            <>
                                <span className="opacity-0">User</span>
                                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-bg-elevated"></div>
                            </>
                        )}
                    </div>
                </header>
                <div className="flex-1 bg-white dark:bg-bg-primary md:rounded-b-3xl border border-zinc-200 dark:border-border border-t-0 overflow-scroll 2xl:overflow-hidden">
                    {children}
                </div>
            </div>
        </>
    );
}
