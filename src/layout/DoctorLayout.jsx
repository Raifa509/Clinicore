import React from 'react'
import DoctorHeader from '../components/doctors/DoctorHeader'
import DoctorSidebar from '../components/doctors/DoctorSidebar'
import { Outlet } from 'react-router'

export default function DoctorLayout() {
  return (
    <div className='bg-surface'>
      <div className="min-h-screen  flex p-2 gap-2">
        <DoctorSidebar />
        <div className='flex-1 '>
          <DoctorHeader />
          <main className="p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

