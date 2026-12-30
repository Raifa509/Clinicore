import { X } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const DURATION = 500 

export default function SidebarLayout({ title, isOpen, onClose, children }) {
    const [show, setShow] = useState(false)

    useEffect(() => {
        if (!isOpen) {
            setShow(false)
            return
        }

        let frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => setShow(true))
        })

        return () => cancelAnimationFrame(frame)
    }, [isOpen])

    const handleClose = () => {
        setShow(false)
        setTimeout(onClose, DURATION)
    }

    return (
        <div
            className={`fixed inset-0 z-50 transition-[visibility] duration-500 ${show ? 'visible' : 'invisible'
                }`}
        >
            {/* Backdrop */}
            <div
                onClick={handleClose}
                className={`absolute inset-0 bg-gray-500/20 transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0'
                    }`}
            />

            {/* Drawer */}
            <aside
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className={`absolute my-5 right-0 top-0 flex h-172 w-full max-w-sm flex-col bg-surface shadow-md rounded-2xl  transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${show ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <header className="flex items-center justify-between  px-5 py-4">
                    <h2 className="text-lg font-semibold text-primary">{title}</h2>
                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Close"
                        className="rounded-full cursor-pointer p-1.5 text-2xl leading-none text-gray-500 hover:bg-gray-100"
                    >
                       <X size={22}/>
                    </button>
                </header>

                <div className="flex-1 overflow-y-auto p-5">{children}</div>
            </aside>
        </div>
    )
}