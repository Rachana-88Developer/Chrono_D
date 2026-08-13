"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Role = "PUBLIC" | "PATIENT" | "PROVIDER" | "ADMIN" | "SUPPORT";

interface User {
    id: number;
    username: string;
    email: string;
}

interface AuthContextType {
    role: Role;
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (tokens: { access: string; refresh: string }, user: User) => void;
    logout: () => void;
    updateUser: (userData: User) => void;
    getAuthHeader: () => { Authorization: string } | {};
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [role, setRole] = useState<Role>("PUBLIC");
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [tokens, setTokens] = useState<{ access: string; refresh: string } | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Load from localStorage
        const storedUser = localStorage.getItem("praxia_user");
        const storedTokens = localStorage.getItem("praxia_tokens");
        if (storedUser && storedTokens) {
            setUser(JSON.parse(storedUser));
            setTokens(JSON.parse(storedTokens));
            setIsAuthenticated(true);
            setRole("PATIENT");
        }
        setIsLoading(false);
    }, []);

    const login = (newTokens: { access: string; refresh: string }, userData: User) => {
        setTokens(newTokens);
        setUser(userData);
        setIsAuthenticated(true);
        setRole("PATIENT");
        localStorage.setItem("praxia_user", JSON.stringify(userData));
        localStorage.setItem("praxia_tokens", JSON.stringify(newTokens));
    };

    const logout = () => {
        setRole("PUBLIC");
        setUser(null);
        setTokens(null);
        setIsAuthenticated(false);
        localStorage.removeItem("praxia_user");
        localStorage.removeItem("praxia_tokens");
    };

    const updateUser = (userData: User) => {
        setUser(userData);
        localStorage.setItem("praxia_user", JSON.stringify(userData));
    };

    const getAuthHeader = () => {
        if (tokens?.access) {
            return { Authorization: `Bearer ${tokens.access}` };
        }
        return {};
    };

    return (
        <AuthContext.Provider value={{ role, user, isAuthenticated, isLoading, login, logout, updateUser, getAuthHeader }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
};
