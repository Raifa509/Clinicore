import { CircleCheck, CirclePause, Clipboard, ClipboardPlus, Edit, LayoutGrid, Search, Trash } from 'lucide-react'
import React, { useState } from 'react'
import TableLayout from '../../components/common/TableLayout'

export default function AdminServices() {
  const [tab, setTab] = useState("All")
  const initialForm = { serviceName: '', speciality: '', price: '', description: '', isActive: true }
  const [form, setForm] = useState(initialForm)
  const tabCategory = ["All", "Active", "Inactive"]
  const specialityOptions = ["General Medicine", "Cardiology", "Dermatology", "Neurology"]
  const serviceMock = [
    {
      serviceName: "General Consultation",
      speciality: "General Medicine",
      price: 100,
      description: "Routine check-up and medical advice",
      isActive: true
    },
    {
      serviceName: "ECG",
      speciality: "Cardiology",
      price: 150,
      description: "Records the electrical activity of the heart",
      isActive: true
    },
    {
      serviceName: "Skin Allergy Test",
      speciality: "Dermatology",
      price: 250,
      description: "Identifies common skin allergens",
      isActive: false
    },
    {
      serviceName: "EEG",
      speciality: "Neurology",
      price: 400,
      description: "Records the electrical activity of the brain",
      isActive: true
    }
  ]
  const resetForm = () => {
    setForm(initialForm)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.serviceName.trim()) return
    console.log({ ...form, price: Number(form.price) }) // replace with your API call
    resetForm()
  }
  // column
  const columns = [

    {
      key: 'serviceName',
      label: 'Service',
      align: 'text-left'
    },
    {
      key: 'speciality',
      label: 'Speciality',
      align: 'text-left'
    },
    {
      key: 'price',
      label: 'Price',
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


        </div>
      )
    },
    {
      key: "",

    }
  ]
  return (
    <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:min-h-[calc(100vh-6rem)]">
      {/* left side: page content */}
      <div className="flex-1 min-w-0">
        <h1 className="text-2xl flex items-center gap-1 font-semibold text-primary">
          <ClipboardPlus size={25} />Services
        </h1>
        <p className="text-gray-500">
          Manage clinic services and procedures
        </p>
        {/* cards */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4'>
          <div className="shadow-md rounded-xl p-4  transition-shadow duration-300 hover:shadow-lg">
            <div className="flex items-center gap-3">
              <div className='h-10 w-10 flex items-center justify-center bg-sky-100 rounded-full'>
                <Clipboard className='text-sky-800' />
              </div>
              <div className='flex flex-col'>
                <p className='text-2xl font-bold'>10</p>
                <p className='text-sm text-gray-500'>Total Services</p>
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
        <div className='flex items-center justify-between w-full bg-gray-100 rounded-xl px-4 py-1.5 mt-5 gap-3 flex-wrap'>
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
                className="px-8 py-2 bg-white w-full sm:w-100 rounded-lg  focus:border-primary focus:outline-none transition"
              />
              {/* {
                                search && <X size={16} className="absolute top-2.5 right-3 text-gray-400 cursor-pointer" onClick={() => setSearch("")} />
                            } */}
            </div>
          </div>
        </div>
        <div className='mt-4 overflow-x-auto'>
          <TableLayout
            columns={columns}
            data={serviceMock}
          // loading={loading}
          />
        </div>
      </div>

      {/* right side form */}
      <aside className="w-full lg:w-80 shrink-0 flex flex-col bg-white rounded-xl shadow-md border mt-5 border-gray-100 p-5">
        <h2 className="text-lg font-semibold text-primary mb-4">Add Service</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="serviceName" className="text-sm font-semibold text-gray-700">
              Service Name <span className="text-red-500">*</span>
            </label>
            <input
              id="serviceName"
              name="serviceName"
              type="text"
              required
              value={form.serviceName}
              onChange={handleChange}
              placeholder="e.g. ECG"
              className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="speciality" className="text-sm font-semibold text-gray-700">
              Speciality <span className="text-red-500">*</span>
            </label>
            <select
              id="speciality"
              name="speciality"
              required
              value={form.speciality}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:border-primary focus:outline-none transition cursor-pointer"
            >
              <option value="" disabled>Select speciality</option>
              {specialityOptions.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="price" className="text-sm font-semibold text-gray-700">
              Price <span className="text-red-500">*</span>
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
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

          <div className="flex justify-end gap-3 mt-auto pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={resetForm}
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
      </aside>
    </div>
  )
}