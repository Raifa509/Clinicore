import React, { use, useEffect, useState } from 'react'
import Button from '../../components/common/Button'
import { Plus, Edit, RotateCcw, Ban, Check, Copy } from 'lucide-react'
import SearchBox from '../../components/common/Search'
import TableLayout from '../../components/common/TableLayout'
import ModalLayout from '../../components/common/ModalLayout'
import Dropdown from '../../components/common/Dropdown'
import api from '../../api/axiosInstance'
import Pagination from '../../components/common/Pagination'

const getInitials = (name = '') => {
  return name
    ?.trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(word => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?'
}

export default function AdminUsers() {
  const [isOpen, setIsopen] = useState(false)
  const [password, setPassword] = useState('')
  const [isCopied, setIsCopied] = useState(false)
  const [role, setRole] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setErrors] = useState(false)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    const getAllUsers = async () => {
      try {
        setLoading(true)
        setErrors(false)

        const response = await api.get(
          `/admin/users?page=${page}&pageSize=10`
        )

        setUsers(response.data.users)
        setTotalCount(response.data.totalCount)

      } catch (e) {
        console.error(e)
        setErrors(e.response?.data?.message || 'Failed to load users')
      } finally {
        setLoading(false)
      }
    }

    getAllUsers()
  }, [page])
  
  // search
  const filteredUsers = users.filter((user) => {
    const searchTerm = search.toLowerCase().trim()
    return (
      user.fullName?.toLowerCase().includes(searchTerm) || user.userName?.toLowerCase().includes(searchTerm)
    )
  })

  const columns = [
    {
      key: 'fullName',
      label: 'User',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
            {getInitials(row.fullName)}
          </div>

          <span className="font-semibold text-gray-800">
            {row.fullName || 'Unknown User'}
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
          receptionist: 'bg-[#FCEBF0] text-[#B77F91]'
        }
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${roleStyles[row.role?.toLowerCase()] || 'bg-gray-100 text-gray-600'
            }`}>
            {row.role ? row.role : "N/A"}
          </span>
        )
      }
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (row) => (
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${row.isActive
          ? 'bg-green-100 text-green-700'
          : 'bg-red-100 text-red-700'
          }`}>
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
            ? new Date(row.createdAt).toLocaleDateString('en-GB', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })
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
            ? new Date(row.lastLoginAt + 'Z').toLocaleString('en-GB', {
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
          <button
            onClick={() => console.log('Edit', row.id)}
            className="text-blue-500 cursor-pointer hover:text-blue-700"
            title="Edit"
          >
            <Edit size={17} />
          </button>
          <button
            onClick={() => console.log('Deactivate', row.id)}
            className="text-red-500 hover:text-red-700 cursor-pointer"
            title="Deactivate"
          >
            <Ban size={17} />
          </button>
        </div>
      )
    }
  ]

  // handle copy
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      console.error('Copy failed:', error)
    }
  }

  return (
    <>
      <h1 className="text-2xl font-semibold text-primary">
        Users
      </h1>

      <p className="text-gray-500">
        Create accounts, assign roles and control access
      </p>

      <div className="flex mt-6 items-center justify-between">
        <SearchBox search={search} setSearch={setSearch} />

        <Button text="New User" icon={Plus} onClick={() => setIsopen(1)} />
      </div>

      <TableLayout
        columns={columns}
        data={filteredUsers}
        loading={loading}
      />
      <div className='flex items-center justify-center mt-15'>
        <Pagination
          page={page}
          setPage={setPage}
          hasNextPage={users.length === 10}
          totalCount={totalCount}
        />
      </div>
      {
        isOpen && (
          <>
            <ModalLayout
              title="Create User"
              onClose={() => setIsopen(false)}
            >
              <form action="">
                <div className='mb-5'>
                  <label className='font-medium'>Full Name</label>
                  <input type='text' className="px-4 py-2 border border-primary/10 w-full mt-2 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                  />
                </div>
                <div className='mb-5 flex gap-3'>
                  <div>
                    <label className='font-medium'>Username</label>
                    <input type='text' className="px-4 py-2 border border-primary/10 w-full mt-2 rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                    />
                  </div>
                  <div className='flex-1'>
                    <Dropdown
                      label="Role"
                      value={role}
                      onChange={setRole}
                      placeholder=""
                      options={[
                        { label: 'Admin', value: 'admin' },
                        { label: 'Doctor', value: 'doctor' },
                        { label: 'Receptionist', value: 'receptionist' }
                      ]}
                    />
                  </div>

                </div>
                <div className="mb-5">
                  <label className="font-medium">Temporary password</label>

                  <div className="relative mt-2">
                    <input
                      type="text"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        setIsCopied(false)
                      }}

                      className="px-4 py-2 pr-12 border border-primary/10 w-full rounded-lg bg-gray-100 focus:border-primary focus:outline-none transition"
                    />

                    <button
                      type="button"
                      onClick={handleCopy}
                      disabled={!password}
                      title="Copy password"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-primary disabled:opacity-40 transition cursor-pointer"
                    >
                      {isCopied ? <Check size={18} /> : <Copy size={18} />}
                    </button>
                  </div>
                </div>

                <div className='flex items-center justify-end gap-4 mt-13'>
                  <button className=" border border-brand text-brand rounded-lg px-5 py-2 flex items-center gap-2 hover:bg-primary/10 transition-colors duration-200 cursor-pointer">Cancel</button>
                  <Button text="Save" />
                </div>
              </form>
            </ModalLayout>
          </>
        )
      }
    </>
  )
}