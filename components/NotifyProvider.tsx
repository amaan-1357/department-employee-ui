"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Alert, Snackbar } from "@mui/material";

type Notify = (msg: string, severity?: "success" | "error" | "info" | "warning") => void;

const NotifyContext = createContext<{ notify: Notify }>({ notify: () => {} });
export function useNotify() { return useContext(NotifyContext); }

export default function NotifyProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);
    const [msg, setMsg] = useState("");
    const [severity, setSeverity] = useState<"success" | "error" | "info" | "warning">("info");

    const notify: Notify = (m, s = "info") => {
        setMsg(m);
        setSeverity(s);
        setOpen(true);
    };

    return (
        <NotifyContext.Provider value={{ notify }}>
            {children}
            <Snackbar
                open={open}
                autoHideDuration={3500}
                onClose={() => setOpen(false)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert onClose={() => setOpen(false)} severity={severity} variant="filled" sx={{ width: "100%" }}>
                    {msg}
                </Alert>
            </Snackbar>
        </NotifyContext.Provider>
    );
}