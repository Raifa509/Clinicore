import { CalendarClock, CalendarDays, CalendarPlus2, ChartColumn, ClipboardList, CreditCard, Icon, LayoutDashboard, ListOrdered, LogOut, ScrollText, Settings, Stethoscope, Tags, UserPlus, Users } from 'lucide-react'
import React from 'react'
import { Link, NavLink } from 'react-router'
import { useAuth } from '../../context/AuthContext'

export default function StaffSidebar() {
  const { logout } = useAuth()
  const menuItems = [
    {
      label: "Dashboard",
      href: "/receiption/dashboard",
      icon: LayoutDashboard
    },
    {
      label: "Patients",
      href: "/receiption/patients",
      icon: Users
    },
    {
      label: "Register Patient",
      href: "/receiption/doctors",
      icon: UserPlus
    },
    {
      label: "Appointments",
      href: "/receiption/appointments",
      icon: CalendarDays
    },
    {
      label: "Book Appointment",
      href: "/receiption/appointments/new",
      icon: CalendarPlus2
    },
    {
      label: "Queue",
      href: "/receiption/queue",
      icon: ListOrdered
    },

    {
      label: "Payments",
      href: "/receiption/payments",
      icon: CreditCard
    },

  ]

  return (
    <div className="w-59 rounded-2xl flex flex-col h-[98vh] bg-brand text-white p-6 ">
      <div className="flex items-center gap-1 ms-1.5">
        <img src="/logo.png" alt="Logo" className="w-8 h-8 " />
        <h1 className="text-2xl font-semibold tracking-tighter">CliniCore</h1>

      </div>
      <nav className="mt-15 flex-1">
        {
          menuItems.map((item) => {
            const Icons = item.icon
            return (
              <NavLink to={item.href} key={item.href} className={({ isActive }) => `my-1 flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors  ${isActive
                ? "bg-white/20 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                <Icons size={20} />
                {item.label}
              </NavLink>
            )
          })
        }

      </nav>
      <button className='flex px-4 py-2.5 rounded-lg transition-colors items-center gap-2  text-white/70 hover:bg-white/10 hover:text-white cursor-pointer'>
        <Settings size={20} />
        Settings
      </button>
      <button onClick={logout} className='flex px-4 py-2.5 rounded-lg transition-colors items-center gap-2  text-white/70 hover:bg-white/10 hover:text-white cursor-pointer'>
        <LogOut size={20} />
        Sign Out
      </button>

    </div>
  )
}
