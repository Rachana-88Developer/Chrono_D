"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, Card, CardContent, Button, Stack, Alert, Chip, Divider, CircularProgress } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import TopNav from "../../components/TopNav";
import { Psychology, InfoOutlined } from "@mui/icons-material";
import { useAuth } from "../../context/AuthContext";

export default function AIInsights() {
    const router = useRouter();
    const { isAuthenticated, getAuthHeader } = useAuth();
    const [loading, setLoading] = useState(false);
    const [insight, setInsight] = useState<any>(null);
    const [mounted, setMounted] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [stage, setStage] = useState<string>("");

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && !isAuthenticated) {
            router.push("/");
        }
    }, [mounted, isAuthenticated, router]);

    const generateInsight = async () => {
        setLoading(true);
        setError(null);
        setStage("Initializing secure connection...");

        try {
            setTimeout(() => setStage("Reading your health records..."), 1000);
            setTimeout(() => setStage("Performing vector search in Qdrant..."), 3000);
            setTimeout(() => setStage("Analyzing clinical data for risk flags..."), 6000);
            setTimeout(() => setStage("Generating personalized wellness report..."), 10000);

            const response = await fetch("http://localhost:8000/api/wellness/insight/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...getAuthHeader()
                }
            });

            if (response.ok) {
                const data = await response.json();
                setInsight(data);
            } else {
                const data = await response.json();
                setError(data.error || "Failed to generate insight.");
            }
        } catch (err) {
            console.error(err);
            setError("Connection to backend failed.");
        } finally {
            setLoading(false);
            setStage("");
        }
    };

    if (!mounted) return null;

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "280px" }}>
                <TopNav />
                <Box sx={{ p: 4, bgcolor: "background.default" }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        AI Wellness Insights
                    </Typography>

                    <Alert severity="info" sx={{ mb: 4, borderRadius: 2 }}>
                        AI insights are generated using only your real clinical data. No data is shared with third parties.
                    </Alert>

                    <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 4, p: 2 }}>
                        <CardContent>
                            {!insight && !loading && (
                                <Box sx={{ textAlign: "center", py: 10 }}>
                                    <Psychology sx={{ fontSize: 80, color: "divider", mb: 2 }} />
                                    <Typography variant="h5" gutterBottom>Analyze your live health data?</Typography>
                                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                                        The AI will process your medications, uploads, and profile to identify risks and trends.
                                    </Typography>
                                    <Button variant="contained" size="large" onClick={generateInsight} sx={{ px: 6 }}>
                                        Generate Live Insight
                                    </Button>
                                </Box>
                            )}

                            {loading && (
                                <Box sx={{ textAlign: "center", py: 10 }}>
                                    <CircularProgress size={60} sx={{ mb: 2, color: '#0ea5e9' }} />
                                    <Typography variant="h6" fontWeight="bold" color="primary">{stage}</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                        Scanning records... this takes approximately 10-15 seconds for clinical accuracy.
                                    </Typography>
                                </Box>
                            )}

                            {error && !loading && (
                                <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
                            )}

                            {insight && (
                                <Stack spacing={3}>
                                    {/* Detect Verdict for Status Badge */}
                                    {(() => {
                                        const lines = insight.insight.split('\n');
                                        const verdictLine = lines.find((l: string) => l.toLowerCase().includes('final verdict:'));

                                        if (verdictLine) {
                                            const verdict = verdictLine.split(':')[1].replace(/[*[\]]/g, '').trim().toUpperCase();
                                            let color = "success";
                                            if (verdict.includes("DANGEROUS")) color = "error";
                                            else if (verdict.includes("ATTENTION") || verdict.includes("NEEDS")) color = "warning";

                                            return (
                                                <Alert severity={color as any} variant="filled" sx={{ fontWeight: 'bold', fontSize: '1.2rem', borderRadius: 3 }}>
                                                    {verdict}
                                                </Alert>
                                            );
                                        }
                                        return null;
                                    })()}

                                    <Box>
                                        <Typography variant="overline" color="primary" fontWeight="bold">AI Report</Typography>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                whiteSpace: 'pre-wrap',
                                                fontSize: '1.1rem',
                                                lineHeight: 1.8,
                                                color: 'text.primary'
                                            }}
                                        >
                                            {insight.insight}
                                        </Typography>
                                    </Box>

                                    <Divider />

                                    <Box>
                                        <Typography variant="overline" color="text.secondary">Sources Consulted</Typography>
                                        <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                                            {insight.used_data.map((d: string) => (
                                                <Chip key={d} label={d} size="small" variant="filled" color="primary" sx={{ opacity: 0.8 }} />
                                            ))}
                                        </Stack>
                                    </Box>

                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Typography variant="caption" color="text.secondary">
                                            Generated on {new Date().toLocaleDateString()}
                                        </Typography>
                                        <Button variant="text" size="small" onClick={() => setInsight(null)}>Reset Analysis</Button>
                                    </Stack>
                                </Stack>
                            )}
                        </CardContent>
                    </Card>
                </Box>
            </Box>
        </Box>
    );
}
