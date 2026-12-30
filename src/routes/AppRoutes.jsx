import React from 'react'
import { Route, Routes } from 'react-router'
import AdminDashboard from '../pages/admin/AdminDashboard'
import StaffsDashboard from '../pages/staffs/StaffsDashboard'
import DoctorsDashboard from '../pages/doctor/DoctorDashboard'
import Login from '../pages/Login'
import PageNotFound from '../pages/PageNotFound'
import AdminLayout from '../layout/AdminLayout'
import AdminUsers from '../pages/admin/AdminUsers'
import AdminDoctors from '../pages/admin/AdminDoctors'
import StaffsLayout from '../layout/StaffsLayout'
import DoctorLayout from '../layout/DoctorLayout'
import ProtectedRoute from './ProtectedRoute'
import AccessDenied from '../pages/AccessDenied'
import AdminSpecialities from '../pages/admin/AdminSpecialities'
import AdminServices from '../pages/admin/AdminServices'
import NewDoctorPage from '../pages/admin/NewDoctorPage'

export default function AppRoutes() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Login />} />

                {/* admin paths */}
                <Route path="/admin" element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <AdminLayout />
                    </ProtectedRoute>
                }>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<AdminUsers />} />

                    <Route path="doctors" element={<AdminDoctors />} />
                    <Route path="doctors/new" element={<NewDoctorPage />} />

                    <Route path="specialities" element={<AdminSpecialities />} />
                    <Route path="services" element={<AdminServices />} />
                </Route>

                {/* receiption */}
                <Route path='/receiption' element={<ProtectedRoute allowedRoles={["Receptionist"]}>
                    <StaffsLayout />
                </ProtectedRoute>}>
                    <Route path="dashboard" element={<StaffsDashboard />} />
                </Route>

                {/* doctor */}
                <Route path='/doctor' element={<ProtectedRoute allowedRoles={["Doctor"]}>
                    <DoctorLayout />
                </ProtectedRoute>}>
                    <Route path="dashboard" element={<DoctorsDashboard />} />
                </Route>
                {/* Unauthorized */}
                <Route
                    path="/unauthorized"
                    element={<AccessDenied />}
                />

                <Route path="*" element={<PageNotFound />} />
            </Routes>
        </>
    )
}
