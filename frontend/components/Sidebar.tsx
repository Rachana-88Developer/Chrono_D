"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "Home", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg> },
        { href: "/dashboard", label: "Dashboard", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg> },
        { href: "/profile", label: "My Health Profile", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg> },
        { href: "/data", label: "Data Sources", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /></svg> },
        { href: "/insights", label: "AI Insights", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></svg> },
        { href: "/recommendations", label: "Recommendations", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" /><path d="M9 21h6" /></svg> },
    ];

    const bottomItems = [
        { href: "/consent", label: "Consent & Privacy", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg> },
        { href: "/settings", label: "Settings", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg> },
        { href: "/support", label: "Help & Support", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg> },
    ];

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname?.startsWith(href);
    };

    return (
        <aside
            className="px-sidebar"
            style={{
                display: "flex",
                flexDirection: "column",
                overflowY: "auto",
                background: "var(--panel)",
                backdropFilter: "blur(24px)",
                borderRight: "1px solid var(--border)",
                padding: "24px 16px",
                width: "260px",
                position: "fixed",
                left: 0,
                top: 0,
                zIndex: 1000
            }}
        >
            {/* Logo Section */}
            <div style={{
                paddingBottom: "var(--s-4)",
                marginBottom: "var(--s-4)",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        flexShrink: 0
                    }}>
                        <img
                            src="/logo.png"
                            alt="PraxiaOne"
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                        <div style={{ lineHeight: "1", fontSize: "22px", fontWeight: "800" }}>
                            <span style={{ color: "#1e293b" }}>Praxia</span>
                            <span style={{ color: "#0ea5e9" }}>One</span>
                        </div>
                        <span style={{
                            fontSize: "9px",
                            color: "#718096",
                            fontWeight: "500",
                            textTransform: "uppercase",
                            marginTop: "2px"
                        }}>
                            Driven Personal Wellness
                        </span>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--s-1)" }}>
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "var(--s-3)",
                            padding: "12px 14px",
                            borderRadius: "4px",
                            color: isActive(item.href) ? "var(--primary)" : "var(--sidebar-text, #4a5568)",
                            background: isActive(item.href)
                                ? "var(--sidebar-active, rgba(102, 126, 234, 0.12))"
                                : "transparent",
                            textDecoration: "none",
                            fontSize: "15px",
                            fontWeight: isActive(item.href) ? "600" : "500",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive(item.href)) {
                                e.currentTarget.style.background = "var(--sidebar-hover, rgba(102, 126, 234, 0.08))";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive(item.href)) {
                                e.currentTarget.style.background = "transparent";
                            }
                        }}
                    >
                        <span style={{ fontSize: "18px" }}>{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </nav>

            {/* Bottom Navigation */}
            <div style={{
                marginTop: "auto",
                paddingTop: "var(--s-6)",
                borderTop: "1px solid var(--divider)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--s-1)"
            }}>
                {bottomItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "var(--s-3)",
                            padding: "12px 14px",
                            borderRadius: "4px",
                            color: isActive(item.href) ? "var(--primary)" : "var(--sidebar-text, #4a5568)",
                            background: isActive(item.href)
                                ? "var(--sidebar-active, rgba(102, 126, 234, 0.12))"
                                : "transparent",
                            textDecoration: "none",
                            fontSize: "15px",
                            fontWeight: isActive(item.href) ? "600" : "500",
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                            if (!isActive(item.href)) {
                                e.currentTarget.style.background = "var(--sidebar-hover, rgba(102, 126, 234, 0.08))";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!isActive(item.href)) {
                                e.currentTarget.style.background = "transparent";
                            }
                        }}
                    >
                        <span style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "20px", height: "20px" }}>{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </div>
        </aside>
    );
}
