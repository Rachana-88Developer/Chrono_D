"use client";
import React, { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Paper,
    Grid,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    IconButton,
    CircularProgress
} from "@mui/material";
import { Storage, Upload, Watch, Medication } from "@mui/icons-material";
import Sidebar from "../../components/Sidebar";
import TopNav from "../../components/TopNav";
import Link from "next/link";

const dataSources = [
    { title: "Care Plans", path: "/data/care-plan", icon: <Upload />, desc: "Upload and manage your health care plans." },
    { title: "Lab Results", path: "/data/labs", icon: <Upload />, desc: "Centralize your blood tests and lab reports." },
    { title: "Wearables & Vitals", path: "/data/wearables", icon: <Watch />, desc: "Sync data from your smart devices." },
    { title: "Medications", path: "/data/meds", icon: <Medication />, desc: "Track your current and past medications." },
];

export default function DataSourcesPage() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAllDocs = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/wellness/upload/");
                if (response.ok) {
                    const data = await response.json();
                    setDocuments(data);
                }
            } catch (error) {
                console.error("Failed to fetch all documents", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllDocs();
    }, []);

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "260px" }}>
                <TopNav />
                <Box sx={{ p: 4, bgcolor: "background.default" }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Data Sources
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 4 }}>
                        Manage all your health data inputs in one place.
                    </Typography>

                    <Grid container spacing={3} sx={{ mb: 6 }}>
                        {dataSources.map((source) => (
                            <Grid key={source.title} size={{ xs: 12, sm: 6, md: 3 }}>
                                <Card
                                    component={Link}
                                    href={source.path}
                                    sx={{
                                        height: '100%',
                                        textDecoration: 'none',
                                        display: 'block',
                                        transition: 'transform 0.2s',
                                        '&:hover': { transform: 'translateY(-4px)' },
                                        border: 1,
                                        borderColor: 'divider',
                                        borderRadius: 3
                                    }}
                                    elevation={0}
                                >
                                    <CardContent>
                                        <Box sx={{ color: 'primary.main', mb: 2 }}>
                                            {source.icon}
                                        </Box>
                                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                                            {source.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {source.desc}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                        All Uploaded Documents
                    </Typography>
                    <Paper elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3 }}>
                        {loading ? (
                            <Box sx={{ p: 4, textAlign: 'center' }}><CircularProgress /></Box>
                        ) : (
                            <List>
                                {documents.length > 0 ? (
                                    documents.map((doc, index) => (
                                        <React.Fragment key={doc.id}>
                                            <ListItem
                                                secondaryAction={
                                                    <IconButton edge="end" component="a" href={`http://localhost:8000${doc.file}`} target="_blank">
                                                        <Box sx={{ fontSize: '0.8rem', mr: 1, color: 'text.secondary' }}>
                                                            {doc.doc_type === 'CARE_PLAN' ? 'Care Plan' : 'Lab Result'}
                                                        </Box>
                                                        <Upload fontSize="small" />
                                                    </IconButton>
                                                }
                                            >
                                                <ListItemIcon>
                                                    <Storage sx={{ color: doc.doc_type === 'CARE_PLAN' ? 'primary.main' : 'secondary.main' }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={doc.file.split('/').pop()}
                                                    secondary={`Uploaded: ${new Date(doc.uploaded_at).toLocaleDateString()}`}
                                                />
                                            </ListItem>
                                            {index < documents.length - 1 && <Divider />}
                                        </React.Fragment>
                                    ))
                                ) : (
                                    <Box sx={{ p: 4, textAlign: 'center' }}>
                                        <Typography color="text.secondary">No documents uploaded yet.</Typography>
                                    </Box>
                                )}
                            </List>
                        )}
                    </Paper>
                </Box>
            </Box>
        </Box>
    );
}
