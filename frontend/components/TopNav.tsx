"use client";

import { ThemeSwitcher } from "./ThemeSwitcher";
import Link from "next/link";

export default function TopNav() {
    return (
        <header
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 48px",
                height: "80px",
                background: "var(--surface)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                borderBottom: "1px solid var(--border)",
                position: "sticky",
                top: 0,
                zIndex: 900
            }}
        >
            {/* Center Navigation - matching mockup */}
            <nav style={{
                display: "flex",
                alignItems: "center",
                gap: "32px",
                marginLeft: "auto",
                marginRight: "auto"
            }}>
                <ThemeSwitcher />

                <div style={{
                    padding: "6px 16px",
                    background: "rgba(255, 255, 255, 0.5)",
                    backdropFilter: "blur(4px)",
                    borderRadius: "4px",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "var(--primary, #667eea)",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.02)"
                }}>
                    Light
                </div>

                <Link href="/maboghs" style={{ textDecoration: "none" }}>
                    <span style={{ fontSize: "14px", fontWeight: "600", color: "#718096" }}>Maboghs</span>
                </Link>

                <Link href="/about" style={{ textDecoration: "none" }}>
                    <span style={{ fontSize: "14px", fontWeight: "600", color: "#718096" }}>About</span>
                </Link>
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Link href="/" style={{ textDecoration: "none" }}>
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "8px 16px",
                        background: "rgba(255, 255, 255, 0.6)",
                        borderRadius: "4px",
                        border: "1px solid #E2E8F0",
                        color: "#4A5568",
                        fontSize: "14px",
                        fontWeight: "600",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
                    }}>
                        <span>🏠</span>
                        <span>Home</span>
                    </div>
                </Link>

                <Link href="/dashboard" style={{ textDecoration: "none" }}>
                    <div style={{
                        padding: "8px 20px",
                        background: "#48BB78",
                        color: "white",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "600",
                        boxShadow: "0 4px 12px rgba(72, 187, 120, 0.25)"
                    }}>
                        Get Started
                    </div>
                </Link>

                <Link href="/login" style={{ textDecoration: "none" }}>
                    <div style={{
                        padding: "8px 24px",
                        background: "white",
                        borderRadius: "4px",
                        border: "1px solid #E2E8F0",
                        color: "#4A5568",
                        fontSize: "14px",
                        fontWeight: "600",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.03)"
                    }}>
                        Log In
                    </div>
                </Link>
            </div>
        </header>
    );
}

