import React, { useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import { Plus, Edit, Ban, Check, Copy, Trash, Users, UserRoundShield, UserPlus, Search, X, CircleCheck, CirclePause, Stethoscope, Briefcase } from 'lucide-react'
import TableLayout from '../../components/common/TableLayout'
import SidebarLayout from '../../components/common/SidebarLayout'
import Dropdown from '../../components/common/Dropdown'
import api from '../../api/axiosInstance'
import Pagination from '../../components/common/Pagination'
import { toast } from 'sonner'
import ConfirmationModal from '../../components/common/ConfirmationModal'

const PAGE_SIZE = 5

const getInitials = (name = '') => {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?'
}

export default function AdminUsers() {

  // Table states
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Drawer state
  const [isOpen, setIsOpen] = useState(false)

  // Form states
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [userName, setUserName] = useState('')
  const [role, setRole] = useState('')
  const [password, setPassword] = useState('')
  const [isCopied, setIsCopied] = useState(false)
  const [refresh, setRefresh] = useState(false)

  // confirmation modal
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [actionType, setActionType] = useState('')

  // Fetch users 
  useEffect(() => {
    const getAllUsers = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await api.get(
          `/admin/users?page=${page}&pageSize=${PAGE_SIZE}&search=${encodeURIComponent(debouncedSearch.trim())}`
        )

        setUsers(response.data.users)
        setTotalCount(response.data.totalCount)

      } catch (e) {
        console.error(e)
        setError(
          e.response?.data?.message || 'Failed to load users'
        )
      } finally {
        setLoading(false)
      }
    }

    getAllUsers()

  }, [page, debouncedSearch, refresh])

  // Fetch counts for the statistic cards (all users, ignores search)
  const [counts, setCounts] = useState(null)

  useEffect(() => {
    let cancelled = false

    const getCounts = async () => {
      try {
        const allUsers = []
        let currentPage = 1
        let total = 0

        do {
          const response = await api.get(`/admin/users?page=${currentPage}&pageSize=100&search=`)
          if (cancelled || response.data.users.length === 0) break
          allUsers.push(...response.data.users)
          total = response.data.totalCount
          currentPage += 1
        } while (allUsers.length < total)

        if (cancelled) return

        const active = allUsers.filter(user => user.isActive).length

        setCounts({
          total: allUsers.length,
          active,
          inactive: allUsers.length - active,
          staff: allUsers.filter(user => user.role?.toLowerCase() === 'receptionist').length,
          doctors: allUsers.filter(user => user.role?.toLowerCase() === 'doctor').length
        })
      } catch (e) {
        console.error(e)
        if (!cancelled) setCounts(null)
      }
    }

    getCounts()

    return () => { cancelled = true }

  }, [refresh])

  const stats = [
    { label: 'Total Users', value: counts?.total, icon: Users, color: 'bg-sky-100 text-sky-800' },
    { label: 'Staff', value: counts?.staff, icon: Briefcase, color: 'bg-purple-100 text-purple-600' },
    { label: 'Doctors', value: counts?.doctors, icon: Stethoscope, color: 'bg-amber-100 text-amber-600' },
    { label: 'Active', value: counts?.active, icon: CircleCheck, color: 'bg-green-100 text-green-600' },
    { label: 'Inactive', value: counts?.inactive, icon: CirclePause, color: 'bg-indigo-100 text-indigo-600' }
  ]

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 500)

    return () => clearTimeout(timer)

  }, [search])

  const askConfirmation = (id, type) => {
    setSelectedUser(id)
    setActionType(type)
    setConfirmOpen(true)
  }
  const handleConfirm = async () => {
    if (!selectedUser) return

    if (actionType === 'delete') {
      await handleDelete(selectedUser)
    } else if (actionType === 'deactivate') {
      await handleDeactivate(selectedUser)
    }

    setConfirmOpen(false)
    setSelectedUser(null)
    setActionType('')
  }
  // Reset form
  const resetForm = () => {
    setFirstName('')
    setLastName('')
    setUserName('')
    setRole('')
    setPassword('')
    setIsCopied(false)
  }

  // Open drawer
  const openDrawer = () => {
    resetForm()
    setIsOpen(true)
  }

  // Close drawer
  const closeDrawer = () => {
    setIsOpen(false)
    resetForm()
  }

  // Search handler
  const handleSearch = (value) => {
    setSearch(value)
  }

  // Copy password
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setIsCopied(true)

      setTimeout(() => setIsCopied(false), 2000)

    } catch (error) {
      console.error('Copy failed:', error)
    }
  }

  // deactivate user
  const handleDeactivate = async (id) => {
    if (!id) return

    const promise = api.patch(`/admin/users/${id}/status`)

    toast.promise(promise, {
      loading: 'Deactivating user...',
      success: 'User deactivated successfully',
      error: 'Failed to deactivate user',
    })

    try {
      await promise
      setRefresh(prev => !prev)
    } catch (e) {
      console.error(e.response?.data || e)
    }
  }


  // delete user
  const handleDelete = async (id) => {
    if (!id) return

    const promise = api.delete(`/admin/users/${id}/remove`)

    toast.promise(promise, {
      loading: 'Deleting user...',
      success: 'User deleted successfully',
      error: 'Failed to delete user',
    })

    try {
      await promise
      setRefresh(prev => !prev)
    } catch (e) {
      console.error(e.response?.data || e)
    }
  }

  // Table columns
  const columns = [
    {
      key: 'fullName',
      label: 'User',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
            {getInitials(row.firstName)}
          </div>

          <span className="font-semibold text-gray-800">
            {row.firstName + ' ' + row.lastName || 'Unknown User'}
          </span>
        </div>
      )
    },
    {
      key: 'userName',
      label: 'Username'
    },
    {
      key: 'role',
      label: 'Role',
      render: (row) => {
        const roleStyles = {
          admin: 'bg-purple-100 text-purple-700',
          doctor: 'bg-blue-100 text-blue-700',
          receptionist: 'bg-[#FCEBF0] text-pink-500'
        }

        return (
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${roleStyles[row.role?.toLowerCase()] ||
              'bg-gray-100 text-gray-600'
              }`}
          >
            {row.role || 'N/A'}
          </span>
        )
      }
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (row) => (
        <span
          className={`px-3 py-1.5 rounded-full flex items-center justify-center text-xs font-semibold ${row.isActive
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
            }`}
        >
          {row.isActive ? 'Active' : 'Inactive'}
        </span>
      )
    },
    {
      key: 'createdAt',
      label: 'Joined On',
      render: (row) => (
        <span className="text-gray-500">
          {row.createdAt
            ? new Date(row.createdAt).toLocaleDateString('en-GB')
            : 'N/A'}
        </span>
      )
    },
    {
      key: 'lastLoginAt',
      label: 'Last Sign-in',
      render: (row) => (
        <span className="text-gray-500">
          {row.lastLoginAt
            ? new Date(
              row.lastLoginAt.endsWith('Z')
                ? row.lastLoginAt
                : row.lastLoginAt + 'Z'
            ).toLocaleString('en-GB', {
              timeZone: 'Asia/Dubai',
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            })
            : 'Never'}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-3 ms-5">

          {
            (row.role != "Admin") && (
              <button
                type="button"
                onClick={() => askConfirmation(row.id, 'delete')}
                className="text-red-500 cursor-pointer hover:text-red-600"
                title="Delete"
              >
                <Trash size={17} />
              </button>
            )
          }

          {
            (row.isActive && row.role != "Admin") && (
              <button
                type="button"
                onClick={() => askConfirmation(row.id, 'deactivate')}
                className="text-red-500 hover:text-red-700 cursor-pointer"
                title="Deactivate"
              >
                <Ban size={17} />
              </button>

            )
          }
        </div>
      )
    }
  ]

  // handle submit new user
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!firstName.trim() || !lastName.trim() || !userName.trim() || !role || !password) {
      return
    }

    const promise = api.post('/admin/users', {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      userName: userName.trim(),
      role,
      temporaryPassword: password
    })

    toast.promise(promise, {
      loading: 'Creating new user...',
      success: 'New user created successfully',
      error: 'Failed to create user',
    })

    try {
      await promise
      closeDrawer()
      setPage(1)
      setRefresh(prev => !prev)
      setDebouncedSearch(search.trim())

    } catch (e) {
      console.error('User creation failed:', e.response?.data || e)

      setError(
        e.response?.data?.message || 'Failed to create user'
      )
    }
  }

  return (
    <>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl flex items-center gap-1 font-semibold text-primary">
            <UserRoundShield size={25} />Users
          </h1>

          <p className="text-gray-500">
            Create accounts, assign roles and control access
          </p>
        </div>

        <Button
          text="New User"
          icon={UserPlus}
          onClick={openDrawer}
        />
      </div>

      {/* Statistic cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-5 gap-4 mt-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 shadow-md rounded-xl p-4 transition-shadow duration-300 hover:shadow-lg">
            <div className={`h-10 w-10 flex items-center justify-center rounded-full ${color}`}>
              <Icon />
            </div>
            <div>
              <p className="text-2xl font-bold">{value ?? '–'}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex items-center justify-end flex-wrap w-full bg-gray-100 rounded-xl px-4 py-1.5 mt-5 gap-3">
      

        <div className="relative w-full sm:w-100">
          <Search size={15} className="absolute top-2.5 left-3 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search here"
            className="w-full px-8 py-2 bg-white rounded-lg focus:border-primary focus:outline-none transition"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => handleSearch('')}
              className="absolute top-2.5 right-3 text-gray-400 cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 mt-4 text-sm">
          {error}
        </p>
      )}

      {/* Users Table */}
      <div className='mt-4'>
        <TableLayout
          columns={columns}
          data={users}
          loading={loading}
        />
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center mt-3">

        <Pagination
          page={page}
          setPage={setPage}
          totalCount={totalCount}
          pageSize={PAGE_SIZE}
        />

      </div>


      {isOpen && (
        <SidebarLayout
          title="Create User"
          isOpen={isOpen}
          onClose={closeDrawer}
        >

          <form onSubmit={handleSubmit} className="flex flex-col">

            {/* Full Name */}
            <div className="mb-5 flex flex-col gap-5">

              <div>
                <label className="font-medium">
                  First Name
                </label>

                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter first name"
                  required
                  className="px-4 py-2 border border-primary/10 w-full mt-2 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                />
              </div>
              <div>
                <label className="font-medium">
                  Last Name
                </label>

                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter last name"
                  required
                  className="px-4 py-2 border border-primary/10 w-full mt-2 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                />
              </div>
            </div>

            {/* Username and Role */}
            <div className="mb-5 flex flex-col gap-5">

              <div>
                <label className="font-medium">
                  Username
                </label>

                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter username"
                  required
                  className="px-4 py-2 border border-primary/10 w-full mt-2 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                />
              </div>

              <div>

                <Dropdown
                  label="Role"
                  value={role}
                  onChange={setRole}
                  placeholder="Select role"
                  options={[
                    { label: 'Doctor', value: 'Doctor' },
                    { label: 'Receptionist', value: 'Receptionist' }
                  ]}
                />

              </div>

            </div>

            {/* Temporary Password */}
            <div className="mb-5">

              <label className="font-medium">
                Temporary Password
              </label>

              <div className="relative mt-2">

                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setIsCopied(false)
                  }}
                  placeholder="Enter temporary password"
                  required
                  className="px-4 py-2 pr-12 border border-primary/10 w-full rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                />

                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!password}
                  title="Copy password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary disabled:opacity-40 transition cursor-pointer"
                >
                  {isCopied
                    ? <Check size={18} />
                    : <Copy size={18} />
                  }
                </button>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 mt-5 pt-4 border-t border-gray-100">

              <button
                type="button"
                onClick={closeDrawer}
                className="border border-brand text-brand rounded-lg px-5 py-2 hover:bg-primary/10 transition-colors duration-200 cursor-pointer"
              >
                Cancel
              </button>

              <Button
                text="Save"
              />

            </div>

          </form>

        </SidebarLayout>
      )}
      <ConfirmationModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        title={
          actionType === 'delete'
            ? 'Delete User?'
            : 'Deactivate User?'
        }
        message={
          actionType === 'delete'
            ? 'Are you sure you want to permanently delete this user? This action cannot be undone.'
            : 'Are you sure you want to deactivate this user? They will no longer be able to access the system.'
        }
        confirmText={
          actionType === 'delete' ? 'Delete User' : 'Deactivate'
        }
      />
    </>
  )
}