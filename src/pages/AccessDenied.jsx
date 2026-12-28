
import React from 'react'
import { Link } from 'react-router-dom'

export default function AccessDenied() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">

            <h1 className="text-8xl font-bold text-brand">
                403
            </h1>

            <h2 className="text-2xl font-semibold text-gray-800 mt-4">
                Access Denied
            </h2>

            <p className="text-gray-500 mt-2 text-center">
                You don't have permission to access this page.
            </p>

            <Link
                to="/"
                className="mt-6 px-6 py-3 bg-brand text-white rounded-lg
                hover:opacity-90 transition"
            >
                Back to Login
            </Link>

        </div>
    )
}
