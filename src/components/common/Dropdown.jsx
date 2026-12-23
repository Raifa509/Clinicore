
import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'

export default function Dropdown({
    label,
    value,
    onChange,
    options = [],
    placeholder = 'Select an option',
    className = ''
}) {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!dropdownRef.current?.contains(event.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const selectedOption = options.find(
        (option) => option.value === value
    )

    return (
        <div className={`w-full ${className}`} ref={dropdownRef}>
            {label && (
                <label className="block font-medium text-gray-700 mb-2">
                    {label}
                </label>
            )}

            <div className="relative">
                {/* Dropdown trigger */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`flex items-center justify-between w-full px-4 py-2.5 rounded-lg border bg-gray-100 text-sm transition
            ${isOpen
                            ? 'border-primary ring-2 ring-primary/10'
                            : 'border-primary/10 hover:border-primary/30'
                        }`}
                >
                    <span className={selectedOption ? 'text-gray-800' : 'text-gray-400'}>
                        {selectedOption?.label || placeholder}
                    </span>

                    <ChevronDown
                        size={18}
                        className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                            }`}
                    />
                </button>

                {/* Dropdown options */}
                {isOpen && (
                    <div className="absolute z-50 mt-2 w-full bg-white border border-gray-100 rounded-lg shadow-lg  animate-in fade-in duration-150">
                        {options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                    onChange(option.value)
                                    setIsOpen(false)
                                }}
                                className={`flex items-center justify-between w-full px-3 py-2.5  text-sm text-left transition
                  ${value === option.value
                                        ? 'bg-primary/10 text-primary font-medium'
                                        : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {option.label}

                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
