import React from 'react'
import { X } from 'lucide-react'

export default function SidebarLayout({ title, children, onClose, isOpen }) {
    return (
        <div
            className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ease-in-out ${isOpen
                    ? 'opacity-100 visible'
                    : 'opacity-0 invisible pointer-events-none'
                }`}
        >
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={`relative z-10 bg-white w-full max-w-lg h-full shadow-xl p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out ${isOpen
                        ? 'translate-x-0'
                        : 'translate-x-full'
                    }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-primary">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-gray-400 h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-100 hover:text-gray-700 transition duration-200 cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                {children}
            </div>
        </div>
    )
}
