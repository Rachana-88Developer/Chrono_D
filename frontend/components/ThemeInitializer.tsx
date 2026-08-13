"use client";

import { useEffect } from "react";
import { initTheme } from "@/lib/theme";

/**
 * Theme initializer component
 * Place this in your root layout to initialize theme on page load
 */
export function ThemeInitializer() {
    useEffect(() => {
        initTheme();
    }, []);

    return null;
}
