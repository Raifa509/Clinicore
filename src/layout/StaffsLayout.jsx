import React from 'react'
import { Outlet } from 'react-router'
import StaffHeader from '../components/staffs/StaffHeader'
import StaffSidebar from '../components/staffs/StaffSidebar'
import { Toaster } from 'sonner'
import ChangePasswordModal from '../components/common/ChangePasswordModal'
import { useAuth } from '../context/AuthContext'

export default function StaffsLayout() {
    const { user } = useAuth();
  return (
    <div className='bg-surface'>
      <div className="min-h-screen  flex p-2 gap-2">
        <StaffSidebar />
        <div className='flex-1 '>
          <StaffHeader />
          <main className="p-4">
            <Toaster position="bottom-right" richColors />
            <Outlet />
          </main>
          {user?.mustChangePassword && (
            <ChangePasswordModal />
          )}
        </div>
      </div>
    </div>
  )
}
