import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axiosInstance';
import { useNavigate } from 'react-router';

const AuthContext = createContext();
export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()
    // login
    const login = async (username, password) => {
        const response = await api.post("/auth", {
            username, password
        })
        const token = response.data.token
        // save jwt
        sessionStorage.setItem("token", token)

        // get current user details
        const me = await api.get("/auth/me")
        setUser(me.data)
        return me.data
    }
    // Check existing login when app loads
    useEffect(() => {
        const loadUser = async () => {
            const token = sessionStorage.getItem("token")
            if (!token) {
                setLoading(false)
                return
            }
            try {
                const response = await api.get("/auth/me")
                setUser(response.data)
            } catch {
                sessionStorage.removeItem("token")
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        loadUser()
    }, [])

    // refresh user
    const refreshUser = async () => {
        try {
            const response = await api.get("/auth/me");

            const updatedUser = response.data.user;

            setUser(updatedUser);

            return updatedUser;

        } catch (error) {
            console.error("Failed to refresh user:", error);
            throw error;
        }
    };
    // logout
    const logout = () => {
        sessionStorage.removeItem("token")
        navigate("/")
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{
            user, loading, login, logout, refreshUser
        }}>

            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}