import React from 'react'
import { Outlet } from 'react-router'
import StaffHeader from '../components/staffs/StaffHeader'
import StaffSidebar from '../components/staffs/StaffSidebar'

export default function StaffsLayout() {
  return (
    <div className='bg-surface'>
      <div className="min-h-screen  flex p-2 gap-2">
        <StaffSidebar />
        <div className='flex-1 '>
          <StaffHeader />
          <main className="p-4">
            <Outlet />
          </main>

        </div>
      </div>
    </div>
  )
}
