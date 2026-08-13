"use client";

import { Box } from "@mui/material";

export default function Hero() {
    return (
        <div className="px-content" style={{ paddingBottom: 0 }}>
            <div
                style={{
                    padding: "64px 0",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div style={{ maxWidth: "700px", position: "relative", zIndex: 1 }}>
                    <h1 className="h1" style={{ marginBottom: "var(--s-4)", color: "#2d3748" }}>
                        Your Health, Your Data, Your Way.
                    </h1>
                    <p className="p" style={{ marginBottom: "var(--s-6)", fontSize: "18px", lineHeight: "1.7" }}>
                        Connect labs, care plans, wearables, and self-reported wellness—then get AI-assisted guidance on your care.
                    </p>
                    <div style={{ display: "flex", gap: "var(--s-4)", flexWrap: "wrap" }}>
                        <button
                            className="px-btn"
                            style={{
                                background: "#48BB78",
                                color: "white",
                                fontWeight: "600",
                                padding: "12px 28px",
                                fontSize: "16px",
                                borderRadius: "8px",
                                border: "none"
                            }}
                        >
                            Get Started
                        </button>
                        <button
                            className="px-btn"
                            style={{
                                background: "white",
                                color: "#4A5568",
                                padding: "12px 28px",
                                fontSize: "16px",
                                borderRadius: "8px",
                                border: "1px solid #E2E8F0",
                                fontWeight: "600"
                            }}
                        >
                            Log In
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

