import { CalendarClock, CalendarDays, CalendarPlus2, ChartColumn, ClipboardList, CreditCard, Icon, LayoutDashboard, ListOrdered, LogOut, ScrollText, Settings, Stethoscope, Tags, UserPlus, Users } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { useAuth } from '../../context/AuthContext'

export default function DoctorSidebar() {
  const { user,logout } = useAuth()
  const menuItems = [
    {
      label: "Dashboard",
      href: "/doctors/dashboard",
      icon: LayoutDashboard
    },
    {
      label: "My Patients",
      href: "/doctors/my-patients",
      icon: Users
    },
    {
      label: "My Appointments",
      href: "/doctors/appointments",
      icon: CalendarDays
    },

    {
      label: "My Queue",
      href: "/doctors/queue",
      icon: ListOrdered
    },

  ]

  return (
    <div className="w-59 rounded-2xl flex flex-col h-[98vh] bg-brand text-white p-6 ">
      <div className="flex items-center justify-center gap-1 ms-1.5">
        <img src="/logo.png" alt="Logo" className="w-5 h-5 " />
        <h1 className="text-xl font-semibold tracking-tighter">CliniCore</h1>
      </div>
      <div className="flex flex-col  items-center justify-center">
        <div className="h-24 w-24 mt-10 rounded-full overflow-hidden mb-3">
          <img
            src="https://t3.ftcdn.net/jpg/17/59/03/48/360_F_1759034896_NmZndF6qaeuBLaKxRCBgpxsdVSlshP4p.jpg"
            alt="Doctor profile"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <p className='text-[16px] font-semibold'>Dr. {user.firstName}</p>
        <p className='text-gray-200 text-[12px]'>Dermatologist</p>
      </div>
      <nav className="mt-12 flex-1">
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

      <button onClick={logout} className='flex px-4 py-2.5 rounded-lg transition-colors items-center gap-2  text-white/70 hover:bg-white/10 hover:text-white cursor-pointer'>
        <LogOut  size={20} />
        Sign Out
      </button>

    </div>
  )
}
