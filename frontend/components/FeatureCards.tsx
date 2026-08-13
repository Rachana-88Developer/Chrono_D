"use client";

import { Box } from "@mui/material";

export default function FeatureCards() {
    const features = [
        {
            title: "Personalized Wellness Insight",
            desc: "Tailored health recommendations based on your unique data profile.",
            icon: <img src="/logo-1769782431855.png" alt="Wellness" style={{ width: "64px", height: "64px", objectFit: "contain", mixBlendMode: "multiply" }} />,
            color: "#667eea"
        },
        {
            title: "Secure Data Integration",
            desc: "Safe lab, wearable, and EHR data consolidation in one secure place.",
            icon: <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="20" width="32" height="36" rx="4" fill="#F6AD55" /><path d="M32 34V42" stroke="#C05621" strokeWidth="4" strokeLinecap="round" /><circle cx="32" cy="32" r="4" fill="#C05621" /><path d="M22 20V14C22 8.477 26.477 4 32 4C37.523 4 42 8.477 42 14V20" stroke="#CBD5E0" strokeWidth="6" /></svg>,
            color: "#48bb78"
        },
        {
            title: "AI-Assisted Guidance",
            desc: "Advanced machine learning models providing custom health insights.",
            icon: <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="16" width="40" height="36" rx="8" fill="#D53F8C" /><path d="M16 26H22" stroke="white" strokeWidth="4" strokeLinecap="round" /><path d="M42 26H48" stroke="white" strokeWidth="4" strokeLinecap="round" /><rect x="24" y="38" width="16" height="4" rx="2" fill="white" /><path d="M32 16V8" stroke="#D53F8C" strokeWidth="4" /><circle cx="32" cy="6" r="4" fill="#D53F8C" /></svg>,
            color: "#ed64a6"
        },
        {
            title: "Optional Telehealth Access",
            desc: "Connect with healthcare providers directly through our platform.",
            icon: <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="12" width="48" height="32" rx="2" fill="#4FD1C5" stroke="#2C7A7B" strokeWidth="2" /><path d="M4 52H60" stroke="#2D3748" strokeWidth="4" strokeLinecap="round" /><path d="M20 44H44L48 52H16L20 44Z" fill="#CBD5E0" /></svg>,
            color: "#4299e1"
        }
    ];

    return (
        <div className="px-content">
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "24px",
                padding: "24px",
                background: "var(--card)",
                backdropFilter: "blur(10px)",
                borderRadius: "4px",
                marginTop: "24px",
                border: "1px solid var(--border)"
            }}>
                {features.map((feature, idx) => (
                    <div
                        key={idx}
                        style={{
                            padding: "0",
                            transition: "transform 0.2s",
                            cursor: "pointer",
                            background: "transparent",
                            border: "none",
                            display: "flex",
                            flexDirection: "column",
                            textAlign: "center",
                            alignItems: "center",
                            width: "100%",
                            boxShadow: "none",
                        }}
                    >
                        <div style={{
                            width: "64px",
                            height: "64px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "42px",
                            marginBottom: "16px",
                            color: feature.color, // Apply theme color to icon/emoji
                        }}>
                            {feature.icon}
                        </div>
                        <h3 style={{
                            fontSize: "15px",
                            fontWeight: "700",
                            color: "#2d3748",
                            marginBottom: "8px",
                            lineHeight: "1.2"
                        }}>
                            {feature.title}
                        </h3>
                        <p style={{
                            fontSize: "13px",
                            color: "#718096",
                            lineHeight: "1.5",
                            margin: 0
                        }}>
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

