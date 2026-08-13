"use client";

export function TrustBar() {
    return (
        <div className="px-content" style={{ paddingTop: 0 }}>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    background: "var(--card)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    borderRadius: "4px",
                    border: "1px solid var(--border)",
                    width: "100%",
                    margin: "0 auto",
                    padding: "24px"
                }}
            >
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", alignItems: "center", gap: "48px", width: "100%" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span style={{ fontSize: "24px", color: "#4299E1" }}>🛡️</span>
                        <span style={{ fontWeight: "600", color: "#4A5568" }}>HIPAA Compliant</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span style={{ fontSize: "24px", color: "#4299E1" }}>🛡️</span>
                        <span style={{ fontWeight: "600", color: "#4A5568" }}>Secure & Encrypted</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <span style={{ fontSize: "24px", color: "#48BB78" }}>🧾</span>
                        <span style={{ fontWeight: "600", color: "#4A5568" }}>User Controlled Consent</span>
                    </div>
                </div>

                <div style={{ height: "1px", background: "rgba(0,0,0,0.08)", width: "100%" }} />

                <div style={{ display: "flex", justifyContent: "center", gap: "32px", fontSize: "14px", color: "var(--text-secondary)" }}>
                    <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Privacy Policy</a>
                    <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Terms of Service</a>
                    <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Contact Us</a>
                </div>
            </div>
        </div>
    );
}

