import React from 'react'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminHeader from '../components/admin/AdminHeader'
import { Outlet } from 'react-router'
import { Toaster } from 'sonner';

export default function AdminLayout() {
  return (
 <div className='bg-surface'>
      <div className="min-h-screen  flex p-2 gap-2">
        <AdminSidebar />
        <div className='flex-1 '>
        <AdminHeader/>
          <main className="p-4 -mt-2">
             <Toaster position="bottom-right" richColors />
              <Outlet />
          </main>

        </div>
      </div>
 </div>
  )
}
