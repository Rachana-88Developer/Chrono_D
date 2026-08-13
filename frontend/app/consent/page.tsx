"use client";
import React from "react";
import { Box, Typography, Paper, Switch, List, ListItem, ListItemText } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import TopNav from "../../components/TopNav";

export default function ConsentPage() {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "260px" }}>
                <TopNav />
                <Box sx={{ p: 4, bgcolor: "background.default" }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>Consent & Privacy</Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>Manage who can access your health data.</Typography>

                    <Paper elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                        <List>
                            <ListItem>
                                <ListItemText
                                    primary="AI Analysis Consent"
                                    secondary="Allow the AI to analyze your clinical data for insights."
                                />
                                <Switch defaultChecked />
                            </ListItem>
                            <ListItem>
                                <ListItemText
                                    primary="Provider Sharing"
                                    secondary="Allow your healthcare provider to view your self-reported data."
                                />
                                <Switch defaultChecked />
                            </ListItem>
                        </List>
                    </Paper>
                </Box>
            </Box>
        </Box>
    );
}
