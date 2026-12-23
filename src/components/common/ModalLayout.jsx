import React from 'react'
import { X } from 'lucide-react'

export default function ModalLayout({ onClose, children, title }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-black/40 "
       
      />

      {/* Modal Content */}
      <div className="relative z-10 bg-white w-full max-w-xl mx-4 rounded-xl shadow-xl p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-primary">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 h-10 w-10 p-2 flex items-center justify-center rounded-full hover:bg-gray-100 hover:text-gray-700 duration-200 cursor-pointer"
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