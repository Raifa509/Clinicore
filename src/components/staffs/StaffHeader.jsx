import { Bell } from 'lucide-react'
import { useLocation } from 'react-router'
import { useAuth } from '../../context/AuthContext'

export default function StaffHeader() {
  const { pathname } = useLocation()
  const moduleName = pathname.split('/')[2]
  const { user} = useAuth()
  function getModuleName() {
    if (moduleName !== "dashboard") {
      return `${moduleName} Module`
    }
    else {
      return "Welcome back !"
    }
  }
  return (
    <header className="flex items-center justify-between h-18 w-full bg-white px-4 border-b border-gray-100">

      {/* Page heading */}
      <div>
        <h1 className="text-xl font-semibold text-brand">
          Front Desk Dashboard
        </h1>
        <p className="text-sm text-gray-400 capitalize">
          {getModuleName()}
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1">

        {/* Notification */}
        <button className="relative p-2.5 rounded-full hover:bg-gray-100 transition">
          <Bell size={21} className="text-gray-600" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white">
          </span>
        </button>
        {/* Profile */}
        <button className="flex items-center gap-2 rounded-xl px-3 py-2 ">
          <div className="h-10 w-10 bg-brand rounded-full border-2 border-primary text-white flex items-center justify-center text-lg font-semibold">
            {user.firstName[0]}
          </div>
          <div className="text-left">
            <h2 className="text-sm font-semibold text-brand">
             {user.firstName} {user.lastName}
            </h2>
            <p className="text-xs text-gray-400">
              Customer Executive
            </p>
          </div>
        </button>
      </div>
    </header>
  )
}
