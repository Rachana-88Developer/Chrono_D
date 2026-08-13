"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { praxiaTheme } from "../theme/mui-theme";
import { AuthProvider } from "../context/AuthContext";
import { setTheme as setCSSTheme, getTheme, type Theme } from "@/lib/theme";

type ThemeName = "classic" | "midnight" | "aurora";

interface ThemeContextType {
    themeName: ThemeName;
    setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeControl = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useThemeControl must be used within Providers");
    return context;
};

export default function Providers({ children }: { children: React.ReactNode }) {
    const [themeName, setThemeName] = useState<ThemeName>("classic");

    useEffect(() => {
        const stored = getTheme();
        setThemeName(stored);
    }, []);

    const setTheme = (name: ThemeName) => {
        setCSSTheme(name);
        setThemeName(name);
    };

    return (
        <ThemeContext.Provider value={{ themeName, setTheme }}>
            <AuthProvider>
                <ThemeProvider theme={praxiaTheme}>
                    <CssBaseline />
                    {children}
                </ThemeProvider>
            </AuthProvider>
        </ThemeContext.Provider>
    );
}
