"use client";

import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export default function DesignSystemPage() {
    return (
        <div className="px-app">
            {/* Sidebar */}
            <aside className="px-sidebar">
                <div>
                    <h2 className="h3" style={{ color: "var(--primary)" }}>PraxiaOne</h2>
                    <p className="small" style={{ marginTop: "var(--s-2)" }}>AI Wellness Platform</p>
                </div>

                <nav className="px-nav">
                    <a href="/design-system" aria-current="page">
                        <span>🎨</span>
                        <span>Design System</span>
                    </a>
                    <a href="/">
                        <span>🏠</span>
                        <span>Dashboard</span>
                    </a>
                    <a href="/vitals/trends">
                        <span>📊</span>
                        <span>Vital Trends</span>
                    </a>
                    <a href="#">
                        <span>💊</span>
                        <span>Health Data</span>
                    </a>
                    <a href="#">
                        <span>🤖</span>
                        <span>AI Insights</span>
                    </a>
                </nav>

                <div className="px-divider"></div>

                <div className="trust-badge">
                    <span>🔒</span>
                    <span>HIPAA Compliant</span>
                </div>
            </aside>

            {/* Main Content */}
            <main className="px-main">
                {/* Top Navigation */}
                <header className="px-topnav">
                    <h1 className="h2">Design System</h1>
                    <ThemeSwitcher />
                </header>

                {/* Content Area */}
                <div className="px-content">
                    <div className="px-container">
                        {/* Theme Preview Section */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-4)" }}>
                                Three Premium Themes
                            </h2>
                            <p className="p" style={{ marginBottom: "var(--s-6)" }}>
                                PraxiaOne supports Classic (light), Midnight (dark), and Aurora (teal) themes.
                                Click the theme switcher above to cycle through them.
                            </p>

                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "var(--s-6)" }}>
                                <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "var(--s-3)", marginBottom: "var(--s-4)" }}>
                                        <span style={{ fontSize: "24px" }}>☀️</span>
                                        <h3 className="h3">Classic</h3>
                                    </div>
                                    <p className="p">Clean, professional light theme with blue and teal accents.</p>
                                    <div style={{ display: "flex", gap: "var(--s-2)", marginTop: "var(--s-4)" }}>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#0ea5e9" }}></div>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#14b8a6" }}></div>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#22c55e" }}></div>
                                    </div>
                                </div>

                                <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "var(--s-3)", marginBottom: "var(--s-4)" }}>
                                        <span style={{ fontSize: "24px" }}>🌙</span>
                                        <h3 className="h3">Midnight</h3>
                                    </div>
                                    <p className="p">Sophisticated dark theme with vibrant blue highlights.</p>
                                    <div style={{ display: "flex", gap: "var(--s-2)", marginTop: "var(--s-4)" }}>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#38bdf8" }}></div>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#2dd4bf" }}></div>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#22c55e" }}></div>
                                    </div>
                                </div>

                                <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "var(--s-3)", marginBottom: "var(--s-4)" }}>
                                        <span style={{ fontSize: "24px" }}>🌊</span>
                                        <h3 className="h3">Aurora</h3>
                                    </div>
                                    <p className="p">Calming wellness theme with cyan and green tones.</p>
                                    <div style={{ display: "flex", gap: "var(--s-2)", marginTop: "var(--s-4)" }}>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#06b6d4" }}></div>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#22c55e" }}></div>
                                        <div style={{ width: "32px", height: "32px", borderRadius: "var(--r-sm)", background: "#16a34a" }}></div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Typography Section */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-6)" }}>Typography</h2>
                            <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                <h1 className="h1">Heading 1 - 36px Bold</h1>
                                <h2 className="h2" style={{ marginTop: "var(--s-4)" }}>Heading 2 - 28px Semibold</h2>
                                <h3 className="h3" style={{ marginTop: "var(--s-4)" }}>Heading 3 - 22px Semibold</h3>
                                <p className="p" style={{ marginTop: "var(--s-4)" }}>
                                    Paragraph text - 16px Regular. Clear, readable body text for health information.
                                </p>
                                <p className="small" style={{ marginTop: "var(--s-4)" }}>
                                    Small text - 14px. Used for secondary information and captions.
                                </p>
                            </div>
                        </section>

                        {/* Buttons Section */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-6)" }}>Buttons</h2>
                            <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s-4)" }}>
                                    <button className="px-btn px-btn--primary">
                                        <span>✨</span>
                                        <span>Get Started</span>
                                    </button>
                                    <button className="px-btn px-btn--secondary">
                                        <span>📊</span>
                                        <span>View Data</span>
                                    </button>
                                    <button className="px-btn px-btn--ghost">
                                        <span>⚙️</span>
                                        <span>Settings</span>
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Form Elements */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-6)" }}>Form Elements</h2>
                            <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                <div style={{ display: "grid", gap: "var(--s-6)", maxWidth: "500px" }}>
                                    <div className="px-field">
                                        <label className="px-label">Email Address</label>
                                        <input type="email" className="px-input" placeholder="your@email.com" />
                                    </div>
                                    <div className="px-field">
                                        <label className="px-label">Blood Pressure Reading</label>
                                        <input type="text" className="px-input" placeholder="120/80" />
                                    </div>
                                    <div className="px-field">
                                        <label className="px-label">Notes</label>
                                        <textarea className="px-textarea" rows={4} placeholder="Add your health notes..."></textarea>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Badges & Status */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-6)" }}>Badges & Status</h2>
                            <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s-4)", marginBottom: "var(--s-6)" }}>
                                    <div className="px-badge">
                                        <span className="status-indicator status-indicator--success"></span>
                                        <span>Normal</span>
                                    </div>
                                    <div className="px-badge">
                                        <span className="status-indicator status-indicator--warning"></span>
                                        <span>Elevated</span>
                                    </div>
                                    <div className="px-badge">
                                        <span className="status-indicator status-indicator--error"></span>
                                        <span>High</span>
                                    </div>
                                    <div className="px-badge">
                                        <span className="status-indicator status-indicator--info"></span>
                                        <span>Processing</span>
                                    </div>
                                </div>

                                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s-4)" }}>
                                    <div className="trust-badge">
                                        <span>🔒</span>
                                        <span>HIPAA Compliant</span>
                                    </div>
                                    <div className="trust-badge">
                                        <span>🛡️</span>
                                        <span>Secure & Encrypted</span>
                                    </div>
                                    <div className="trust-badge">
                                        <span>✓</span>
                                        <span>Verified Data</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Glass Cards */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-6)" }}>Glass Cards</h2>
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "var(--s-6)" }}>
                                <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                    <h3 className="h3" style={{ marginBottom: "var(--s-3)" }}>Standard Card</h3>
                                    <p className="p">Glassmorphic card with blur and transparency.</p>
                                </div>
                                <div className="px-card px-card--strong" style={{ padding: "var(--s-6)" }}>
                                    <h3 className="h3" style={{ marginBottom: "var(--s-3)" }}>Strong Card</h3>
                                    <p className="p">Less transparent, more prominent.</p>
                                </div>
                                <div className="px-card ai-processing" style={{ padding: "var(--s-6)" }}>
                                    <h3 className="h3" style={{ marginBottom: "var(--s-3)" }}>AI Processing</h3>
                                    <p className="p">Card with pulse animation for AI states.</p>
                                </div>
                            </div>
                        </section>

                        {/* Loading States */}
                        <section style={{ marginBottom: "var(--s-12)" }}>
                            <h2 className="h2" style={{ marginBottom: "var(--s-6)" }}>Loading States</h2>
                            <div className="px-card" style={{ padding: "var(--s-6)" }}>
                                <div style={{ display: "grid", gap: "var(--s-4)" }}>
                                    <div className="skeleton" style={{ height: "60px" }}></div>
                                    <div className="skeleton" style={{ height: "80px" }}></div>
                                    <div className="skeleton" style={{ height: "40px", width: "60%" }}></div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
