import React from 'react'
import Button from '../../components/common/Button'
import { Plus, Edit, RotateCcw, Ban } from 'lucide-react'
import SearchBox from '../../components/common/Search'
import TableLayout from '../../components/common/TableLayout'

export default function AdminUsers() {

  const users = [
    {
      id: 1,
      user: 'Muhammed Riyan',
      login: 'admin',
      role: 'ADMIN',
      status: 'ACTIVE',
      lastSignIn: '23 Dec 2026, 08:12'
    }
  ]

  const columns = [
    {
      key: 'user',
      label: 'User',
      render: (row) => (
        <span className="font-semibold text-gray-800">
          {row.user}
        </span>
      )
    },
    {
      key: 'login',
      label: 'Login'
    },
    {
      key: 'role',
      label: 'Role',
      render: (row) => (
        <span className="font-semibold text-gray-800">
          {row.role}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => (
        <span className="inline-flex px-2 py-1 rounded-md text-xs font-semibold bg-green-50 text-green-600">
          {row.status}
        </span>
      )
    },
    {
      key: 'lastSignIn',
      label: 'Last sign-in'
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => console.log('Edit', row.id)}
            className="text-blue-500 hover:text-blue-700"
            title="Edit"
          >
            <Edit size={17} />
          </button>

          <button
            onClick={() => console.log('Reset password', row.id)}
            className="text-gray-500 hover:text-gray-700"
            title="Reset password"
          >
            <RotateCcw size={17} />
          </button>

          <button
            onClick={() => console.log('Deactivate', row.id)}
            className="text-red-500 hover:text-red-700"
            title="Deactivate"
          >
            <Ban size={17} />
          </button>
        </div>
      )
    }
  ]

  return (
    <>
      <h1 className="text-2xl font-semibold text-primary">
        Users
      </h1>

      <p className="text-gray-500">
        Create accounts, assign roles and control access
      </p>

      <div className="flex mt-6 items-center justify-between">
        <SearchBox />

        <Button text="New User" icon={Plus} />
      </div>

      <TableLayout
        columns={columns}
        data={users}
      />
    </>
  )
}