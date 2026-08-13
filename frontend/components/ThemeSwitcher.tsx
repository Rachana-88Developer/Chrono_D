"use client";

import { useState, useEffect, useRef } from "react";
import { setTheme, getTheme, type Theme } from "@/lib/theme";

interface ThemeSwitcherProps {
    className?: string;
}

export function ThemeSwitcher({ className = "" }: ThemeSwitcherProps) {
    const [currentTheme, setCurrentTheme] = useState<Theme>("classic");
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setCurrentTheme(getTheme());
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleThemeChange = (theme: Theme) => {
        setTheme(theme);
        setCurrentTheme(theme);
        setIsOpen(false);
    };

    const themes: { id: Theme; label: string }[] = [
        { id: "classic", label: "Light" },
        { id: "midnight", label: "Midnight" },
        { id: "aurora", label: "Aurora" },
    ];

    const currentLabel = themes.find(t => t.id === currentTheme)?.label || "Light";

    return (
        <div ref={wrapperRef} className={className} style={{ position: "relative", zIndex: 50 }}>
            {/* Round Box: Dropdown Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "transparent",
                    border: "1px solid var(--border)",
                    borderRadius: "999px",
                    cursor: "pointer",
                    color: "var(--muted)",
                    fontSize: "14px",
                    fontWeight: 600,
                    padding: "6px 14px",
                    transition: "all 0.2s ease"
                }}
            >
                <span>Theme</span>
                <span style={{ fontSize: "10px", transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▼</span>
            </button>

            {isOpen && (
                <div style={{
                    position: "absolute",
                    top: "120%",
                    left: 0,
                    minWidth: "140px",
                    background: "var(--panel)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    boxShadow: "var(--shadow-lg)",
                    padding: "6px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    backdropFilter: "blur(20px)"
                }}>
                    {themes.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => handleThemeChange(t.id)}
                            style={{
                                textAlign: "left",
                                background: currentTheme === t.id ? "var(--surface)" : "transparent",
                                color: currentTheme === t.id ? "var(--primary)" : "var(--text)",
                                padding: "8px 12px",
                                borderRadius: "4px",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "14px",
                                fontWeight: currentTheme === t.id ? 600 : 400,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between"
                            }}
                        >
                            {t.label}
                            {currentTheme === t.id && <span>✓</span>}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
