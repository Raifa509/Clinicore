import { Bell, Settings } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function DoctorHeader() {
  const { user } = useAuth()
  return (
    <header className="flex items-center justify-between h-18 w-full bg-white px-4 border-b border-gray-100">
      {/* Page heading */}
      <div>
        <h1 className="text-xl font-semibold text-brand">
          Welcome Back , Dr. {user.firstName} !
        </h1>

      </div>

      {/* Right section */}
      <div className="flex items-center">

        {/* Notification */}
        <button className="relative p-2.5 rounded-full hover:bg-gray-100 transition">
          <Bell size={21} className="text-gray-600" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white">
          </span>
        </button>
        <button className="p-2.5 rounded-full hover:bg-gray-100 transition">
          <Settings size={21} className="text-gray-600" />
        </button>
      </div>
    </header>
  )
}

