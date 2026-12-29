
import React, { useState } from "react";
import { Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import api from "../../api/axiosInstance";
import { useAuth } from "../../context/AuthContext";


export default function ChangePasswordModal() {
    const { refreshUser } = useAuth();

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPasswords, setShowPasswords] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (currentPassword === newPassword) {
            setError("New password must be different from current password.");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post("/auth/change-password", {
                currentPassword,
                newPassword,
                confirmPassword
            });

            toast.success(response.data.message);

            const updatedUser = await refreshUser();

        } catch (err) {
            const message =
                err.response?.data?.message ||
                err.response?.data?.errors?.join(", ") 

            setError(message);
            toast.error(message);

        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">

            <div className="bg-white w-full max-w-lg mx-4 rounded-xl shadow-xl p-8">

                <div className="mb-6 flex flex-col items-center text-center">

                    <div className="mb-4 rounded-full bg-brand/10 p-4">
                        <ShieldCheck className="h-8 w-8 text-brand" />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900">
                        Change Your Password
                    </h2>

                    <p className="mt-1 text-sm text-gray-400">
                        For your account security, you must change
                        your temporary password before continuing.
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Current Password
                        </label>

                        <input
                            type={showPasswords ? "text" : "password"}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                            className="px-4 py-2 border border-primary/10 w-full rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"

                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            New Password
                        </label>

                        <input
                            type={showPasswords ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                            minLength={8}
                            className="px-4 py-2 border border-primary/10 w-full rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Confirm New Password
                        </label>

                        <input
                            type={showPasswords ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="px-4 py-2 border border-primary/10 w-full rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowPasswords(!showPasswords)}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800"
                    >
                        {showPasswords ? (
                            <EyeOff size={16} />
                        ) : (
                            <Eye size={16} />
                        )}

                        {showPasswords ? "Hide passwords" : "Show passwords"}
                    </button>

                    {error && (
                        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand/90 py-3 duration-200  cursor-pointer font-semibold text-white transition-colors hover:bg-brand disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <Lock size={18} />

                        {loading ? "Changing Password..." : "Change Password"}
                    </button>

                </form>

            </div>
        </div>
    );
}
