"use client";
import React, { useState, useEffect } from "react";
import { Grid, Typography, Card, CardContent, Box, List, ListItem, ListItemText, Divider, CircularProgress } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import TopNav from "../../components/TopNav";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

function SummaryCard({ title, value, color }: { title: string; value: string; color?: string }) {
    return (
        <Card elevation={0} sx={{
            background: "transparent",
            border: "none",
            borderRadius: 3
        }}>
            <CardContent>
                <Typography variant="overline" color="text.secondary" fontWeight="bold">
                    {title}
                </Typography>
                <Typography variant="h4" fontWeight="bold" color={color || "text.primary"}>
                    {value}
                </Typography>
            </CardContent>
        </Card>
    );
}

export default function Dashboard() {
    const router = useRouter();
    const { isAuthenticated, isLoading, getAuthHeader } = useAuth();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && !isLoading && !isAuthenticated) {
            router.push("/");
        }
    }, [mounted, isLoading, isAuthenticated, router]);

    useEffect(() => {
        if (!mounted || isLoading || !isAuthenticated) return;
        const fetchDashboard = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/wellness/dashboard/", {
                    headers: { ...getAuthHeader() }
                });
                if (response.ok) {
                    const result = await response.json();
                    setData(result);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, [mounted, isAuthenticated]);

    const chartData = [
        { name: "Mon", value: 65, secondary: 40 },
        { name: "Tue", value: 72, secondary: 45 },
        { name: "Wed", value: 68, secondary: 42 },
        { name: "Thu", value: 85, secondary: 50 },
        { name: "Fri", value: 78, secondary: 48 },
        { name: "Sat", value: 92, secondary: 55 },
        { name: "Sun", value: 88, secondary: 52 },
    ];

    if (!mounted) return null;

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', bgcolor: 'background.default' }}>
            <CircularProgress />
        </Box>
    );

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", background: "transparent" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "260px", background: "transparent" }}>
                <TopNav />
                <Box sx={{ p: { xs: 2, md: 4 } }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Health Overview
                    </Typography>
                    <Grid container spacing={3} sx={{ mb: 4 }}>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <SummaryCard
                                title="Vitals Snapshot"
                                value={data?.vitals || "Stable"}
                                color={data?.vitals === "Needs Review" ? "error.main" : "success.main"}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <SummaryCard
                                title="Medications"
                                value={data?.medications || "0 Active"}
                                color="primary.main"
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <SummaryCard
                                title="Recent Labs"
                                value={data?.labs_pending || "0 Pending"}
                                color="warning.main"
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                            <SummaryCard
                                title="AI Risk Flags"
                                value={data?.risk_level || "Low"}
                                color={data?.risk_level === "High Risk" ? "error.main" : "success.main"}
                            />
                        </Grid>
                    </Grid>

                    <Grid container spacing={4}>
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Card elevation={0} sx={{
                                background: "transparent",
                                border: "none",
                                borderRadius: 3,
                                height: "100%"
                            }}>
                                <CardContent>
                                    <Typography variant="h6" fontWeight="bold" gutterBottom>Health Timeline</Typography>
                                    <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>Detailed health metrics visualization from the last 7 days.</Typography>
                                    <Box sx={{ height: 320, width: "100%", mt: 2 }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={chartData}>
                                                <defs>
                                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                <XAxis
                                                    dataKey="name"
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: "#64748b", fontSize: 12 }}
                                                    dy={10}
                                                />
                                                <YAxis
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tick={{ fill: "#64748b", fontSize: 12 }}
                                                />
                                                <Tooltip
                                                    contentStyle={{
                                                        borderRadius: "12px",
                                                        border: "none",
                                                        boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                                                        fontSize: "12px"
                                                    }}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="value"
                                                    stroke="#0ea5e9"
                                                    strokeWidth={3}
                                                    fillOpacity={1}
                                                    fill="url(#colorValue)"
                                                    animationDuration={1500}
                                                />
                                                <Area
                                                    type="monotone"
                                                    dataKey="secondary"
                                                    stroke="#10b981"
                                                    strokeWidth={2}
                                                    strokeDasharray="5 5"
                                                    fill="transparent"
                                                    animationDuration={2000}
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Card elevation={0} sx={{
                                background: "transparent",
                                border: "none",
                                borderRadius: 3,
                                height: "100%"
                            }}>
                                <CardContent>
                                    <Typography variant="h6" fontWeight="bold" gutterBottom>Recent Activity</Typography>
                                    <List>
                                        {(data?.feed || ["No recent activity"]).map((item: any, i: number) => (
                                            <React.Fragment key={i}>
                                                <ListItem sx={{ px: 0 }}>
                                                    <ListItemText
                                                        primary={typeof item === 'string' ? item : item.text}
                                                        secondary={typeof item === 'string' ? "Recently" : item.time}
                                                        primaryTypographyProps={{ fontWeight: 500 }}
                                                    />
                                                </ListItem>
                                                {i < (data?.feed?.length || 0) - 1 && <Divider />}
                                            </React.Fragment>
                                        ))}
                                    </List>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Box>
    );
}
