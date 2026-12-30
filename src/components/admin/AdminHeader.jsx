
import { Bell, ChevronDown } from 'lucide-react'
import { useLocation } from 'react-router'
import { useAuth } from '../../context/AuthContext'

export default function AdminHeader() {
  const { pathname } = useLocation()
  const moduleName = pathname.split('/')[2]
  const {user}=useAuth()
  function getModuleName() {
    if (moduleName == "dashboard") {
      return `Welcome back , Admin !`
    }

  }
  return (
    <header className="flex items-center justify-end h-12 w-full bg-white ">
      {/* Right section */}
      <div className="flex items-center gap-1">

        {/* Notification */}
        {/* <button className="relative p-2.5 rounded-full hover:bg-gray-100 transition">
          <Bell size={21} className="text-gray-600" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white">
          </span>
        </button> */}
        {/* Profile */}
        <button className="flex items-center gap-2 rounded-xl px-3 py-2 ">
          <div className="h-9 w-9 bg-brand rounded-full border-2 border-primary text-white flex items-center justify-center text-sm font-semibold">
            {user.firstName[0]}{user.lastName[0]}
          </div>
          <div className="text-left">
            <h2 className="text-sm font-semibold text-brand">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
          <ChevronDown size={20} className='text-gray-500 cursor-pointer'/>
        </button>
      </div>
    </header>
  )
}
