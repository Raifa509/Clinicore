import React from 'react'

export default function Button({ text, icon, onClick }) {
    const Icon = icon
    return (
        <>
            <button
            onClick={onClick}
            className="text-white bg-brand rounded-lg px-5 py-2 flex items-center gap-2 hover:bg-primary transition-colors duration-200 cursor-pointer"
        >
            {Icon && <Icon size={16} />}
            {text && <span>{text}</span>}
        </button>
        </>
    )
}
