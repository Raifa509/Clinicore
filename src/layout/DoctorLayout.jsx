import React from 'react'
import DoctorHeader from '../components/doctors/DoctorHeader'
import DoctorSidebar from '../components/doctors/DoctorSidebar'
import { Outlet } from 'react-router'
import ChangePasswordModal from '../components/common/ChangePasswordModal';
import { useAuth } from '../context/AuthContext'
import { Toaster } from 'sonner';

export default function DoctorLayout() {
  const { user } = useAuth();
  return (
    <div className='bg-surface'>
      <div className="min-h-screen  flex p-2 gap-2">
        <DoctorSidebar />
        <div className='flex-1 '>
          <DoctorHeader />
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

