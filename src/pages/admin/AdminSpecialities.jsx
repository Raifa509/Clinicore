import { Ban, Check, CircleCheck, CirclePause, Edit, Plus, Search, Stethoscope, Trash, UserGroup, X } from 'lucide-react'
import React, { useState } from 'react'
import Button from '../../components/common/Button'
import TableLayout from '../../components/common/TableLayout'
import SidebarLayout from '../../components/common/SidebarLayout'

export default function AdminSpecialities() {
    const [tab, setTab] = useState("All")
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const initialForm = { speciality: '', description: '', isActive: true }
    const [form, setForm] = useState(initialForm)
    const tabCategory = ["All", "Active", "Inactive"]
    const specialityMock = [
        {
            speciality: "General Medicine",
            description: "General health and common illnesses",
            doctorCount: 6,
            isActive: true
        },
        {
            speciality: "Cardiology",
            description: "Heart and cardiovascular diseases",
            doctorCount: 4,
            isActive: true
        },
        {
            speciality: "Dermatology",
            description: "Skin, hair and nail conditions",
            doctorCount: 3,
            isActive: false
        },
        {
            speciality: "Neurology",
            description: "Brain and nervous system disorders",
            doctorCount: 5,
            isActive: true
        }
    ]
    const closeSidebar = () => {
        setForm(initialForm)
        setIsSidebarOpen(false)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!form.speciality.trim()) return
        console.log(form) // replace with your API call
        closeSidebar()
    }
    // column
    const columns = [
    
        {
            key: 'speciality',
            label: 'Speciality',
            align: 'text-left'
        },
        {
            key: 'description',
            label: 'Description',
            align: 'text-left'
        },
        {
            key: 'doctorCount',
            label: 'Doctors',
            align: 'text-center'
        },
        {
            key: 'isActive',
            label: 'Status',
            align: 'text-center',
            render: (row) => (
                <span
                    className={`px-3 py-1.5 rounded-full inline-flex items-center justify-center text-xs font-semibold ${row.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                        }`}
                >
                    {row.isActive ? 'Active' : 'Inactive'}
                </span>
            )
        },
        {
            key: 'actions',
            label: 'Actions',
            align: 'text-center',
            render: (row) => (
                <div className="flex items-center justify-center gap-4">
                    <button
                        type="button"
                        className="text-red-500 hover:text-red-600 cursor-pointer"
                        title="Delete"
                    >
                        <Trash size={17} />
                    </button>

                    <button
                        type="button"
                        className="text-blue-500 hover:text-blue-700 cursor-pointer"
                        title="Edit"
                    >
                        <Edit size={17} />
                    </button>

                    <button
                        type="button"
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Deactivate"
                    >
                        <Ban size={17} />
                    </button>
                </div>
            )
        },
        {
            key: "",

        }
    ]
    return (
        <>
            <h1 className="text-2xl flex items-center gap-1 font-semibold text-primary">
                <Stethoscope size={25} />Specialities
            </h1>
            <p className="text-gray-500">
                Manage clinic specialities and their details
            </p>
            <div className='flex justify-end -mt-3'>
                <Button
                    text="Add Speciality"
                    icon={Plus}
                    onClick={() => setIsSidebarOpen(true)}
                />
            </div>
            {/* cards */}
            <div className='grid grid-cols-4 gap-10 '>
                <div className="shadow-md rounded-xl p-4  transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className='h-10 w-10 flex items-center justify-center bg-sky-100 rounded-full'>
                            <Stethoscope className='text-sky-800' />
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-2xl font-bold'>10</p>
                            <p className='text-sm text-gray-500'>Total Specialities</p>
                        </div>
                    </div>
                </div>
                <div className="shadow-md rounded-xl p-4  transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className='h-10 w-10 flex items-center justify-center bg-yellow-100 rounded-full'>
                            <UserGroup className='text-yellow-600' />
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-2xl font-bold'>24</p>
                            <p className='text-sm text-gray-500'>Assigned Doctors</p>
                        </div>
                    </div>
                </div>
                <div className="shadow-md rounded-xl p-4  transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className='h-10 w-10 flex items-center justify-center bg-green-100 rounded-full'>
                            <CircleCheck className='text-green-600' />
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-2xl font-bold'>9</p>
                            <p className='text-sm text-gray-500'>Active</p>
                        </div>
                    </div>
                </div>
                <div className="shadow-md rounded-xl p-4  transition-shadow duration-300 hover:shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className='h-10 w-10 flex items-center justify-center bg-indigo-100 rounded-full'>
                            <CirclePause className='text-indigo-600' />
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-2xl font-bold'>2</p>
                            <p className='text-sm text-gray-500'>Inactive</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* tab+search */}
            <div className='flex items-center justify-between w-full bg-gray-100 rounded-xl px-4 py-1.5 mt-5 gap-3'>
                <div className=''>
                    {tabCategory.map((item) => (
                        <button
                            key={item}
                            onClick={() => setTab(item)}
                            className={`px-4 py-2 cursor-pointer rounded-lg transition-all ${tab === item
                                ? 'bg-white text-primary font-semibold'
                                : 'text-gray-500 hover:text-primary'
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
                <div>
                    <div className='relative'>
                        <Search size={15} className="absolute top-2.5 left-3 text-gray-400" />
                        <input
                            type="text"
                            // value={search}
                            // onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search here"
                            className="px-8 py-2 bg-white w-100 rounded-lg  focus:border-primary focus:outline-none transition"
                        />
                        {/* {
                            search && <X size={16} className="absolute top-2.5 right-3 text-gray-400 cursor-pointer" onClick={() => setSearch("")} />
                        } */}
                    </div>
                </div>
            </div>
            <div className='mt-4'>
                <TableLayout
                    columns={columns}
                    data={specialityMock}
                // loading={loading}
                />
            </div>
            {isSidebarOpen && (
                <SidebarLayout
                    title="Add Speciality"
                    isOpen={isSidebarOpen}
                    onClose={closeSidebar}
                >
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="speciality" className="text-sm font-semibold text-gray-700">
                                Speciality Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="speciality"
                                name="speciality"
                                type="text"
                                required
                                value={form.speciality}
                                onChange={handleChange}
                                placeholder="e.g. Cardiology"
                                className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="description" className="text-sm font-semibold text-gray-700">
                                Description
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows={4}
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Short description of the speciality"
                                className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg resize-none focus:border-primary focus:outline-none transition"
                            />
                        </div>

                        <div className="flex items-center justify-between bg-gray-100 rounded-xl px-4 py-3">
                            <span className="text-sm font-semibold text-gray-700">
                                {form.isActive ? 'Active' : 'Inactive'}
                            </span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={form.isActive}
                                aria-label="Active status"
                                onClick={() => setForm((prev) => ({ ...prev, isActive: !prev.isActive }))}
                                className={`relative h-6 w-11 rounded-full cursor-pointer transition-colors ${form.isActive ? 'bg-primary' : 'bg-gray-300'}`}
                            >
                                <span
                                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${form.isActive ? 'translate-x-5' : 'translate-x-0'}`}
                                />
                            </button>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                            <button
                                type="button"
                                onClick={closeSidebar}
                                className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 cursor-pointer hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 rounded-lg bg-primary text-white font-semibold cursor-pointer hover:opacity-90 transition"
                            >
                                Create
                            </button>
                        </div>
                    </form>
                </SidebarLayout>
            )}
        </>
    )
}
