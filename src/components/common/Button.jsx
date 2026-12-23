import React from 'react'

export default function Button({ text, icon }) {
    const Icon = icon
    return (
        <>
            <button className='text-white bg-brand rounded-lg px-3 py-2.5 flex items-center gap-1 hover:bg-primary transition-colors duration-200 cursor-pointer'><Icon size={16} />{text}</button>
        </>
    )
}
