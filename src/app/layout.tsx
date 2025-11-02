import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import ReduxProvider from "@/components/ReduxProvider";

const manrope = Manrope({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700", "800"],
    variable: "--font-manrope",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Your journal",
    description: "AI Trading Journal",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${manrope.className} antialiased`}>
                <ReduxProvider>
                    <ClerkProvider>{children}</ClerkProvider>
                </ReduxProvider>
            </body>
        </html>
    );
}
