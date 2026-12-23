
import React from 'react'
import { Link } from 'react-router-dom'

export default function PageNotFound() {
    return (
        <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-xl text-center">
                <div className="relative mb-8">

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-64 h-64 rounded-full bg-brand-l blur-3xl opacity-70" />
                    </div>

                    <div className="relative">
                        <h1 className="text-[130px] sm:text-[180px] font-extrabold
              tracking-tighter text-brand leading-none">
                            404
                        </h1>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    <h2 className="text-3xl sm:text-4xl font-bold text-ink">
                        Oops! Page not found
                    </h2>

                    <p className="text-muted text-base sm:text-lg max-w-md mx-auto">
                        The page you're looking for doesn't exist, has been moved,
                        or the URL might be incorrect.
                    </p>

                </div>

                {/* Button */}
                <div className="mt-8 flex flex-col sm:flex-row
          items-center justify-center gap-3">

                    <Link
                        to="/"
                        className="w-full sm:w-auto px-7 py-3 rounded-xl
              bg-brand text-white font-semibold
              hover:bg-brand-d transition-all duration-200
              shadow-lg shadow-brand/20"
                    >
                        Back to Login
                    </Link>

                    <button
                        onclick={() => window.history.back()}
                        className="w-full sm:w-auto px-7 py-3 rounded-xl
              border cursor-pointer border-line bg-white text-ink font-semibold
              hover:bg-brand-l transition-all duration-200"
                    >
                        Go Back
                    </button>

                </div>

                {/* Footer */}
                <p className="mt-12 text-sm text-muted">
                    Lost? Don't worry, let's get you back on track.
                </p>

            </div>
        </div>
    )
}
