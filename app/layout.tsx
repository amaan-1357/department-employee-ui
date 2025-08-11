"use client";

import { ReactNode } from "react";
import ColorModeProvider from "@/theme/colorMode";
import Navbar from "@/components/Navbar";
import NotifyProvider from "@/components/NotifyProvider";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
        <body>
        <ColorModeProvider>
            <NotifyProvider>
                <Navbar />
                <main style={{ padding: 20, maxWidth: 1200, margin: "0 auto" }}>{children}</main>
            </NotifyProvider>
        </ColorModeProvider>
        </body>
        </html>
    );
}