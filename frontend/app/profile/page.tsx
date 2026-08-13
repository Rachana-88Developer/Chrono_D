"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, Paper, Grid, Avatar, Button, Divider, TextField, MenuItem, IconButton } from "@mui/material";
import { Edit, Save, Close, PhotoCamera, Logout } from "@mui/icons-material";
import Sidebar from "../../components/Sidebar";
import TopNav from "../../components/TopNav";
import { useAuth } from "../../context/AuthContext";

export default function ProfilePage() {
    const router = useRouter();
    const { user, logout, isAuthenticated, isLoading, getAuthHeader, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [profile, setProfile] = useState({
        name: user?.username || "User Name",
        email: user?.email || "user@example.com",
        age: "28",
        gender: "Not specified",
        bloodType: "O+",
        height: "175 cm"
    });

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
        const fetchProfile = async () => {
            try {
                // In a real app, you'd include the JWT token here
                const response = await fetch('http://localhost:8000/api/wellness/profile/', {
                    headers: { ...getAuthHeader() }
                });
                if (response.ok) {
                    const data = await response.json();
                    setProfile(prev => ({
                        ...prev,
                        name: data.username || prev.name,
                        age: data.age?.toString() || prev.age,
                        gender: data.gender || prev.gender,
                        bloodType: data.blood_type || prev.bloodType,
                        height: data.height || prev.height
                    }));
                }
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };
        fetchProfile();
    }, [mounted, isAuthenticated]);

    React.useEffect(() => {
        if (user) {
            setProfile(prev => ({
                ...prev,
                name: user.username,
                email: user.email
            }));
        }
    }, [user]);

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setProfile({ ...profile, [field]: e.target.value });
    };

    const handleSave = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/wellness/profile/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    ...getAuthHeader()
                },
                body: JSON.stringify({
                    username: profile.name,
                    age: parseInt(profile.age),
                    gender: profile.gender,
                    blood_type: profile.bloodType,
                    height: profile.height
                })
            });

            if (response.ok) {
                const data = await response.json();
                setIsEditing(false);
                // Update global auth state to reflect new username immediately
                if (user) {
                    updateUser({
                        ...user,
                        username: data.username
                    });
                }
            } else {
                const data = await response.json();
                alert(data.error || "Failed to update profile");
            }
        } catch (error) {
            console.error("Error saving profile:", error);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        // Reset logic could go here if we kept a backup
    };

    if (!mounted) return null;

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flexGrow: 1, ml: { xs: 0, lg: "260px" } }}>
                <TopNav />
                <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: "background.default" }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Typography variant="h4" fontWeight="bold">
                            My Health Profile
                        </Typography>
                        {isEditing ? (
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<Close />}
                                    onClick={handleCancel}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Save />}
                                    onClick={handleSave}
                                    sx={{
                                        borderRadius: 2,
                                        background: "linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%)",
                                    }}
                                >
                                    Save Changes
                                </Button>
                            </Box>
                        ) : (
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<Logout />}
                                    onClick={logout}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Log Out
                                </Button>
                                <Button
                                    variant="contained"
                                    startIcon={<Edit />}
                                    onClick={() => setIsEditing(true)}
                                    sx={{
                                        borderRadius: 2,
                                        background: "linear-gradient(135deg, #0ea5e9 0%, #14b8a6 100%)",
                                    }}
                                >
                                    Edit Profile
                                </Button>
                            </Box>
                        )}
                    </Box>

                    <Grid container spacing={4}>
                        {/* Profile Header Card */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    border: 1,
                                    borderColor: "divider",
                                    borderRadius: 4,
                                    textAlign: 'center',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    bgcolor: 'white'
                                }}
                            >
                                <Box sx={{ position: 'relative', mb: 3 }}>
                                    <Avatar
                                        sx={{
                                            width: 120,
                                            height: 120,
                                            bgcolor: '#0ea5e9',
                                            fontSize: '3rem',
                                            fontWeight: 'bold',
                                            boxShadow: '0 10px 15px -3px rgba(14, 165, 233, 0.2)'
                                        }}
                                    >
                                        {profile.name.charAt(0)}
                                    </Avatar>
                                    {isEditing && (
                                        <IconButton
                                            sx={{
                                                position: 'absolute',
                                                bottom: 0,
                                                right: 0,
                                                bgcolor: 'white',
                                                boxShadow: 2,
                                                '&:hover': { bgcolor: '#f8fafc' }
                                            }}
                                            size="small"
                                        >
                                            <PhotoCamera fontSize="small" color="primary" />
                                        </IconButton>
                                    )}
                                </Box>

                                {isEditing ? (
                                    <Box sx={{ width: '100%' }}>
                                        <TextField
                                            fullWidth
                                            label="Full Name"
                                            variant="outlined"
                                            value={profile.name}
                                            onChange={handleChange('name')}
                                            sx={{ mb: 2 }}
                                        />
                                        <TextField
                                            fullWidth
                                            label="Email Address"
                                            variant="outlined"
                                            value={profile.email}
                                            onChange={handleChange('email')}
                                        />
                                    </Box>
                                ) : (
                                    <>
                                        <Typography variant="h5" fontWeight="800" sx={{ color: '#1e293b', mb: 0.5 }}>
                                            {profile.name}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ mb: 2 }}>
                                            {profile.email}
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                                            <Box sx={{ bgcolor: '#f1f5f9', px: 2, py: 0.5, borderRadius: 10 }}>
                                                <Typography variant="caption" fontWeight="600" color="#64748b">Verified</Typography>
                                            </Box>
                                            <Box sx={{ bgcolor: '#f1f5f9', px: 2, py: 0.5, borderRadius: 10 }}>
                                                <Typography variant="caption" fontWeight="600" color="#64748b">Patient</Typography>
                                            </Box>
                                        </Box>
                                    </>
                                )}
                            </Paper>
                        </Grid>

                        {/* Profile Details Card */}
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 4,
                                    border: 1,
                                    borderColor: "divider",
                                    borderRadius: 4,
                                    bgcolor: 'white'
                                }}
                            >
                                <Typography variant="h6" fontWeight="bold" sx={{ color: '#1e293b', mb: 3 }}>
                                    Personal Information
                                </Typography>

                                <Grid container spacing={3}>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: '600' }}>
                                            Age
                                        </Typography>
                                        {isEditing ? (
                                            <TextField
                                                fullWidth
                                                value={profile.age}
                                                onChange={handleChange('age')}
                                                placeholder="e.g. 28"
                                            />
                                        ) : (
                                            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #f1f5f9' }}>
                                                <Typography variant="body1" fontWeight="600" color="#334155">{profile.age}</Typography>
                                            </Box>
                                        )}
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: '600' }}>
                                            Gender
                                        </Typography>
                                        {isEditing ? (
                                            <TextField
                                                fullWidth
                                                select
                                                value={profile.gender}
                                                onChange={handleChange('gender')}
                                            >
                                                <MenuItem value="Male">Male</MenuItem>
                                                <MenuItem value="Female">Female</MenuItem>
                                                <MenuItem value="Non-binary">Non-binary</MenuItem>
                                                <MenuItem value="Not specified">Not specified</MenuItem>
                                            </TextField>
                                        ) : (
                                            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #f1f5f9' }}>
                                                <Typography variant="body1" fontWeight="600" color="#334155">{profile.gender}</Typography>
                                            </Box>
                                        )}
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: '600' }}>
                                            Blood Type
                                        </Typography>
                                        {isEditing ? (
                                            <TextField
                                                fullWidth
                                                value={profile.bloodType}
                                                onChange={handleChange('bloodType')}
                                                placeholder="e.g. O+"
                                            />
                                        ) : (
                                            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #f1f5f9' }}>
                                                <Typography variant="body1" fontWeight="600" color="#334155">{profile.bloodType}</Typography>
                                            </Box>
                                        )}
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: '600' }}>
                                            Height
                                        </Typography>
                                        {isEditing ? (
                                            <TextField
                                                fullWidth
                                                value={profile.height}
                                                onChange={handleChange('height')}
                                                placeholder="e.g. 175 cm"
                                            />
                                        ) : (
                                            <Box sx={{ p: 2, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #f1f5f9' }}>
                                                <Typography variant="body1" fontWeight="600" color="#334155">{profile.height}</Typography>
                                            </Box>
                                        )}
                                    </Grid>
                                </Grid>

                                <Divider sx={{ my: 4 }} />

                                <Typography variant="h6" fontWeight="bold" sx={{ color: '#1e293b', mb: 2 }}>
                                    Account Status
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Your profile is 85% complete. Add your medical history to improve AI recommendations.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        </Box>
    );
}

