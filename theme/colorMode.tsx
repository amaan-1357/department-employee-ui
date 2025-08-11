"use client";

import { createContext, useContext, useMemo, useState, useEffect, ReactNode } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { createTheme } from "@mui/material/styles";

type Mode = "light" | "dark";
const ColorModeContext = createContext<{ mode: Mode; toggle: () => void }>({ mode: "light", toggle: () => {} });

function buildTheme(mode: Mode) {
    return createTheme({
        palette: {
            mode,
            primary: { main: "#1976d2" },
            secondary: { main: "#f50057" },
        },
        shape: { borderRadius: 12 },
    });
}

export function useColorMode() {
    return useContext(ColorModeContext);
}

export default function ColorModeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<Mode>("light");

    useEffect(() => {
        const saved = (localStorage.getItem("color-mode") as Mode) || "light";
        setMode(saved);
    }, []);

    const value = useMemo(
        () => ({
            mode,
            toggle: () => {
                setMode(prev => {
                    const next = prev === "light" ? "dark" : "light";
                    localStorage.setItem("color-mode", next);
                    return next;
                });
            },
        }),
        [mode]
    );

    const theme = useMemo(() => buildTheme(mode), [mode]);

    return (
        <ColorModeContext.Provider value={value}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    );
}