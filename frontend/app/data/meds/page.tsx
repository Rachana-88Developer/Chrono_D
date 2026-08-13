"use client";
import React, { useState, useEffect } from "react";
import {
    Box,
    Typography,
    Paper,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
    Divider,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    CircularProgress
} from "@mui/material";
import { Medication as MedicationIcon, Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import Sidebar from "../../../components/Sidebar";
import TopNav from "../../../components/TopNav";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";
import { IconButton, Tooltip } from "@mui/material";

interface Medication {
    id: number;
    name: string;
    dosage: string;
    schedule: string;
}

export default function MedicationsPage() {
    const router = useRouter();
    const { isAuthenticated, isLoading, getAuthHeader } = useAuth();
    const [medications, setMedications] = useState<Medication[]>([]);
    const [loading, setLoading] = useState(true);
    const [openAddDialog, setOpenAddDialog] = useState(false);
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [currentMed, setCurrentMed] = useState<Medication | null>(null);
    const [newMed, setNewMed] = useState({ name: "", dosage: "", schedule: "" });
    const [saving, setSaving] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && !isLoading && !isAuthenticated) {
            router.push("/");
        }
    }, [mounted, isLoading, isAuthenticated, router]);

    const fetchMedications = async () => {
        if (!isAuthenticated || isLoading) return;
        try {
            const response = await fetch("http://localhost:8000/api/wellness/meds/", {
                headers: { ...getAuthHeader() }
            });
            if (response.ok) {
                const data = await response.json();
                setMedications(data);
            }
        } catch (error) {
            console.error("Failed to fetch medications", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (mounted && !isLoading && isAuthenticated) {
            fetchMedications();
        }
    }, [mounted, isLoading, isAuthenticated]);

    const handleAddMedication = async () => {
        if (!newMed.name || !newMed.dosage || !newMed.schedule) return;

        setSaving(true);
        try {
            const response = await fetch("http://localhost:8000/api/wellness/meds/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    ...getAuthHeader()
                },
                body: JSON.stringify(newMed),
            });

            if (response.ok) {
                setOpenAddDialog(false);
                setNewMed({ name: "", dosage: "", schedule: "" });
                fetchMedications();
            }
        } catch (error) {
            console.error("Failed to add medication", error);
        } finally {
            setSaving(false);
        }
    };

    const handleUpdateMedication = async () => {
        if (!currentMed || !currentMed.name || !currentMed.dosage || !currentMed.schedule) return;

        setSaving(true);
        try {
            const response = await fetch(`http://localhost:8000/api/wellness/meds/${currentMed.id}/`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    ...getAuthHeader()
                },
                body: JSON.stringify(currentMed),
            });

            if (response.ok) {
                setOpenEditDialog(false);
                setCurrentMed(null);
                fetchMedications();
            }
        } catch (error) {
            console.error("Failed to update medication", error);
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteMedication = async (id: number) => {
        if (!confirm("Are you sure you want to delete this medication?")) return;

        try {
            const response = await fetch(`http://localhost:8000/api/wellness/meds/${id}/`, {
                method: "DELETE",
                headers: { ...getAuthHeader() }
            });

            if (response.ok) {
                fetchMedications();
            }
        } catch (error) {
            console.error("Failed to delete medication", error);
        }
    };

    const openEdit = (med: Medication) => {
        setCurrentMed(med);
        setOpenEditDialog(true);
    };

    if (!mounted) return null;

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: "280px" }}>
                <TopNav />
                <Box sx={{ p: 4, bgcolor: "background.default" }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Typography variant="h4" fontWeight="bold">Medications</Typography>
                        <Button variant="contained" onClick={() => setOpenAddDialog(true)} sx={{ textTransform: 'none', px: 3, borderRadius: 2 }}>Add Medication</Button>
                    </Box>

                    <Paper elevation={0} sx={{ border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "white", overflow: 'hidden' }}>
                        {loading ? (
                            <Box sx={{ p: 4, textAlign: 'center' }}><CircularProgress /></Box>
                        ) : (
                            <List sx={{ p: 0 }}>
                                {medications.map((med, index) => (
                                    <React.Fragment key={med.id}>
                                        <ListItem
                                            sx={{
                                                py: 2.5,
                                                px: 3,
                                                '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                                            }}
                                            secondaryAction={
                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    <Tooltip title="Edit">
                                                        <IconButton edge="end" color="primary" onClick={() => openEdit(med)}>
                                                            <EditIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Delete">
                                                        <IconButton edge="end" color="error" onClick={() => handleDeleteMedication(med.id)}>
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Box>
                                            }
                                        >
                                            <ListItemIcon>
                                                <Box sx={{ bgcolor: 'rgba(14, 165, 233, 0.1)', p: 1, borderRadius: 2, display: 'flex' }}>
                                                    <MedicationIcon color="primary" />
                                                </Box>
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={med.name}
                                                secondary={`${med.dosage} • ${med.schedule}`}
                                                primaryTypographyProps={{ fontWeight: '800', color: '#1e293b' }}
                                                secondaryTypographyProps={{ color: '#64748b' }}
                                            />
                                        </ListItem>
                                        {index < medications.length - 1 && <Divider />}
                                    </React.Fragment>
                                ))}
                                {medications.length === 0 && (
                                    <Box sx={{ p: 6, textAlign: 'center' }}>
                                        <Typography color="text.secondary" fontWeight="medium">No medications added yet.</Typography>
                                    </Box>
                                )}
                            </List>
                        )}
                    </Paper>
                </Box>
            </Box>

            {/* Add Dialog */}
            <Dialog open={openAddDialog} onClose={() => setOpenAddDialog(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle sx={{ fontWeight: 'bold' }}>Add New Medication</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Medication Name"
                        fullWidth
                        variant="outlined"
                        value={newMed.name}
                        onChange={(e) => setNewMed({ ...newMed, name: e.target.value })}
                        sx={{ mt: 1 }}
                    />
                    <TextField
                        margin="dense"
                        label="Dosage (e.g., 500mg)"
                        fullWidth
                        variant="outlined"
                        value={newMed.dosage}
                        onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Schedule (e.g., Daily)"
                        fullWidth
                        variant="outlined"
                        value={newMed.schedule}
                        onChange={(e) => setNewMed({ ...newMed, schedule: e.target.value })}
                    />
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setOpenAddDialog(false)} color="inherit">Cancel</Button>
                    <Button
                        onClick={handleAddMedication}
                        variant="contained"
                        disabled={saving}
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        {saving ? <CircularProgress size={24} /> : "Add Medication"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
                <DialogTitle sx={{ fontWeight: 'bold' }}>Edit Medication</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Medication Name"
                        fullWidth
                        variant="outlined"
                        value={currentMed?.name || ""}
                        onChange={(e) => currentMed && setCurrentMed({ ...currentMed, name: e.target.value })}
                        sx={{ mt: 1 }}
                    />
                    <TextField
                        margin="dense"
                        label="Dosage"
                        fullWidth
                        variant="outlined"
                        value={currentMed?.dosage || ""}
                        onChange={(e) => currentMed && setCurrentMed({ ...currentMed, dosage: e.target.value })}
                    />
                    <TextField
                        margin="dense"
                        label="Schedule"
                        fullWidth
                        variant="outlined"
                        value={currentMed?.schedule || ""}
                        onChange={(e) => currentMed && setCurrentMed({ ...currentMed, schedule: e.target.value })}
                    />
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button onClick={() => setOpenEditDialog(false)} color="inherit">Cancel</Button>
                    <Button
                        onClick={handleUpdateMedication}
                        variant="contained"
                        disabled={saving}
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        {saving ? <CircularProgress size={24} /> : "Save Changes"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
