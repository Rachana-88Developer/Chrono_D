"use client";
import React, { useRef, useState, useEffect } from "react";
import {
    Box,
    Typography,
    Paper,
    Button,
    CircularProgress,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Divider,
    IconButton
} from "@mui/material";
import { Upload, CheckCircle, Description, Download } from "@mui/icons-material";
import Sidebar from "../../../components/Sidebar";
import TopNav from "../../../components/TopNav";

import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";

export default function CarePlanPage() {
    const router = useRouter();
    const { isAuthenticated, isLoading, getAuthHeader, logout } = useAuth();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [documents, setDocuments] = useState<any[]>([]);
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

    const fetchDocuments = async () => {
        if (!isAuthenticated || isLoading) return;
        try {
            const response = await fetch("http://localhost:8000/api/wellness/upload/?doc_type=CARE_PLAN", {
                headers: { ...getAuthHeader() }
            });
            if (response.ok) {
                const data = await response.json();
                setDocuments(data);
            } else if (response.status === 401) {
                logout();
                router.push("/login");
            }
        } catch (error) {
            console.error("Failed to fetch documents", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (mounted && !isLoading && isAuthenticated) {
            fetchDocuments();
        }
    }, [mounted, isLoading, isAuthenticated]);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setStatus("idle");
        setErrorMessage("");

        const formData = new FormData();
        formData.append("file", file);
        formData.append("doc_type", "CARE_PLAN");

        try {
            const response = await fetch("http://localhost:8000/api/wellness/upload/", {
                method: "POST",
                headers: { ...getAuthHeader() },
                body: formData,
            });

            if (response.ok) {
                setStatus("success");
                fetchDocuments();
            } else if (response.status === 401) {
                logout();
                router.push("/login");
            } else {
                const data = await response.json();
                setStatus("error");
                setErrorMessage(data.error || "Upload failed. Please try again.");
            }
        } catch (error) {
            console.error("Upload failed", error);
            setStatus("error");
            setErrorMessage("Connection to server failed.");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    if (!mounted) return null;

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "260px" }}>
                <TopNav />
                <Box sx={{ p: 4, bgcolor: "background.default" }}>
                    <Typography variant="h4" fontWeight="bold" gutterBottom>
                        Manage Care Plans
                    </Typography>

                    <Paper
                        elevation={0}
                        sx={{
                            p: 4,
                            border: "2px dashed #e2e8f0",
                            borderRadius: 3,
                            textAlign: "center",
                            bgcolor: "white",
                            mb: 4
                        }}
                    >
                        {status === "success" ? (
                            <Box>
                                <CheckCircle sx={{ fontSize: 40, color: "success.main", mb: 1 }} />
                                <Typography variant="h6">Care Plan Uploaded Successfully!</Typography>
                                <Button sx={{ mt: 1 }} variant="text" onClick={() => setStatus("idle")}>Upload Another</Button>
                            </Box>
                        ) : (
                            <>
                                <Upload sx={{ fontSize: 32, color: "text.secondary", mb: 1 }} />
                                <Typography variant="h6" gutterBottom>Upload a new care plan</Typography>

                                {status === "error" && (
                                    <Typography color="error" sx={{ mb: 2, fontSize: '0.9rem' }}>
                                        {errorMessage}
                                    </Typography>
                                )}

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleFileChange}
                                />
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={uploading}
                                    sx={{ mt: 1 }}
                                >
                                    {uploading ? <CircularProgress size={24} /> : "Select Care Plan"}
                                </Button>
                            </>
                        )}
                    </Paper>

                    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mt: 4 }}>
                        Your Care Plans
                    </Typography>
                    <Paper elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "white" }}>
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
                                                        <Download />
                                                    </IconButton>
                                                }
                                            >
                                                <ListItemIcon>
                                                    <Description color="primary" />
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
                                        <Typography color="text.secondary">No care plans uploaded yet.</Typography>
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
