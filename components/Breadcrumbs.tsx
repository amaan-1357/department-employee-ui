"use client";

import { Breadcrumbs as MUIBreadcrumbs, Link as MUILink, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
    const pathname = usePathname(); // e.g. /employees
    const parts = pathname.split("/").filter(Boolean);

    const crumbs = parts.map((part, idx) => {
        const href = "/" + parts.slice(0, idx + 1).join("/");
        const label = part.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
        const isLast = idx === parts.length - 1;
        return isLast ? (
            <Typography key={href} color="text.primary">{label}</Typography>
        ) : (
            <MUILink key={href} component={Link} href={href} underline="hover" color="inherit">
                {label}
            </MUILink>
        );
    });

    return (
        <MUIBreadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
            <MUILink component={Link} href="/" underline="hover" color="inherit">Home</MUILink>
            {crumbs}
        </MUIBreadcrumbs>
    );
}