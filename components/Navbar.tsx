"use client";

import { AppBar, Toolbar, Typography, Button, IconButton, Tooltip } from "@mui/material";
import Link from "next/link";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useColorMode } from "@/theme/colorMode";

export default function Navbar() {
    const { mode, toggle } = useColorMode();

    return (
        <AppBar position="sticky" elevation={1}>
            <Toolbar sx={{ gap: 1 }}>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    Dept & Employee Management
                </Typography>
                <Button color="inherit" component={Link} href="/">Dashboard</Button>
                <Button color="inherit" component={Link} href="/departments">Departments</Button>
                <Button color="inherit" component={Link} href="/employees">Employees</Button>
                <Button color="inherit" component={Link} href="/adjust-salary">Salary Adjustment</Button>
                <Tooltip title={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}>
                    <IconButton color="inherit" onClick={toggle} aria-label="toggle theme">
                        {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
                    </IconButton>
                </Tooltip>
            </Toolbar>
        </AppBar>
    );
}