"use client";
import React from "react";
import { Box, Typography, Paper, Grid, Card, CardContent, Button } from "@mui/material";
import { Watch } from "@mui/icons-material";
import Sidebar from "../../../components/Sidebar";
import TopNav from "../../../components/TopNav";

export default function WearablesPage() {
    const devices = [
        { name: "Apple Health", status: "Connected" },
        { name: "Google Fit", status: "Not Connected" },
        { name: "Fitbit", status: "Not Connected" },
    ];

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "260px" }}>
                <TopNav />
                <Box sx={{ p: 4, bgcolor: "background.default" }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Wearables & Vitals
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        Connect and manage your wearable devices to sync health data.
                    </Typography>

                    <Grid container spacing={3}>
                        {devices.map((device) => (
                            <Grid key={device.name} size={{ xs: 12, md: 4 }}>
                                <Card elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                                    <CardContent sx={{ textAlign: 'center' }}>
                                        <Watch sx={{ fontSize: 40, color: 'primary.main', mb: 2 }} />
                                        <Typography variant="h6" fontWeight="bold">{device.name}</Typography>
                                        <Typography color="text.secondary" gutterBottom>{device.status}</Typography>
                                        <Button
                                            variant={device.status === 'Connected' ? "outlined" : "contained"}
                                            fullWidth
                                            sx={{ mt: 2 }}
                                        >
                                            {device.status === 'Connected' ? "Disconnect" : "Connect"}
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Box>
        </Box>
    );
}
