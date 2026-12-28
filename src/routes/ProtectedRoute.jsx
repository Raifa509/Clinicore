
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {

    const { user, loading } = useAuth();

    if (loading) {
        return <p></p>;
    }

    if (!user) {
        return <Navigate to="/" replace />;
    }

    const hasRole = allowedRoles.includes(user.role);

    if (!hasRole) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
}
