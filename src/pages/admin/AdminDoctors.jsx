import { Award, CircleCheck, CirclePause, Mail, Phone, Plus, Search, Stethoscope, User, UserPlus, UserRoundStethoscope, Users, X } from 'lucide-react'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'

const specialityOptions = ["General Medicine", "Cardiology", "Dermatology", "Neurology"]
const tabCategory = ["All", ...specialityOptions]
const doctorMock = [
  { id: 1, name: "Sara Ahmed", speciality: "General Medicine", phone: "+971 50 000 0001", experience: 8, isActive: true },
  { id: 2, name: "Omar Khan", speciality: "Cardiology", phone: "+971 50 000 0002", experience: 12, isActive: true },
  { id: 3, name: "Lina Joseph", speciality: "Dermatology", phone: "+971 50 000 0003", experience: 5, isActive: false },
  { id: 4, name: "Ravi Menon", speciality: "Neurology", phone: "+971 50 000 0004", experience: 15, isActive: true }
]

export default function AdminDoctors() {
  const navigate = useNavigate()
  const [tab, setTab] = useState("All")
  const [search, setSearch] = useState("")

  const filteredDoctors = doctorMock.filter((doctor) =>
    (tab === "All" || doctor.speciality === tab) &&
    doctor.name.toLowerCase().includes(search.trim().toLowerCase())
  )
  const activeCount = doctorMock.filter((doctor) => doctor.isActive).length

  const stats = [
    { label: "Total Doctors", value: doctorMock.length, icon: Users, color: "bg-sky-100 text-sky-800" },
    { label: "Active", value: activeCount, icon: CircleCheck, color: "bg-green-100 text-green-600" },
    { label: "Inactive", value: doctorMock.length - activeCount, icon: CirclePause, color: "bg-indigo-100 text-indigo-600" },
    { label: "Specialities", value: new Set(doctorMock.map((doctor) => doctor.speciality)).size, icon: Award, color: "bg-amber-100 text-amber-600" }
  ]

  return (
    <>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl flex items-center gap-1 font-semibold text-primary">
            <UserRoundStethoscope size={25} />Doctors
          </h1>
          <p className="text-gray-500">Manage clinic doctors</p>
        </div>
        <Button
          text="New Doctor"
          icon={UserPlus}
          onClick={() => navigate('/admin/doctors/new')}
        />
      </div>

      {/* stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-3 shadow-md rounded-xl p-4 transition-shadow duration-300 hover:shadow-lg">
            <div className={`h-10 w-10 flex items-center justify-center rounded-full ${color}`}>
              <Icon />
            </div>
            <div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* tabs + search */}
      <div className="flex items-center justify-between flex-wrap bg-gray-100 rounded-xl px-4 py-1.5 mt-5 gap-3">
        <div className="flex flex-wrap">
          {tabCategory.map((item) => (
            <button
              key={item}
              type="button"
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
        <div className="relative w-full sm:w-100">
          <Search size={15} className="absolute top-2.5 left-3 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search doctor"
            className="w-full px-8 py-2 bg-white rounded-lg focus:outline-none"
          />
          {search && (
            <button type="button" aria-label="Clear search" onClick={() => setSearch("")} className="absolute top-2.5 right-3 text-gray-400 cursor-pointer">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* doctor cards */}
      {filteredDoctors.length === 0 ? (
        <p className="text-center text-gray-500 py-10">No doctors found</p>
      ) : (
        <div className="grid grid-cols-4  gap-8 mt-5">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="flex flex-col overflow-hidden bg-white rounded-2xl border border-gray-200 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="relative h-24 bg-gray-100">
                <span className="absolute top-0 left-0 px-2 py-2 rounded-r-lg bg-brand/90 text-white text-xs font-bold shadow-sm">
                  {doctor.experience}+ yrs exp
                </span>
              </div>

              <div className="flex flex-col items-center text-center px-4">
                <div className="relative -mt-10 h-18 w-18 flex items-center justify-center rounded-full bg-gray-100 text-primary ring-4 ring-white shadow-md">
                  <User size={30} />
                  <span
                    title={doctor.isActive ? 'Active' : 'Inactive'}
                    className={`absolute bottom-1 right-1 h-3 w-3 rounded-full ring-2 ring-white ${doctor.isActive ? 'bg-green-500' : 'bg-gray-400'}`}
                  />
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-gray-800">Dr. {doctor.name}</h3>
                <span className="mt-1.5 px-3 py-1 rounded-full bg-gray-100 text-primary text-xs font-semibold">
                  {doctor.speciality}
                </span>
                <span className='mt-3 text-black flex  items-center gap-2'><Phone size={14} />9855555555</span>
              </div>

              <div className="flex items-center gap-2 p-4 mt-3">
                <button
                  type="button"
                  onClick={() => navigate(`/admin/doctors/${doctor.id}`)}
                  className="flex-1 px-3 py-2 rounded-lg bg-primary text-sm font-semibold text-white cursor-pointer hover:opacity-90 transition"
                >
                  View
                </button>
                <a
                  href={`tel:${doctor.phone.replace(/\s/g, '')}`}
                  title={`Call ${doctor.phone}`}
                  aria-label={`Call Dr. ${doctor.name}`}
                  className="h-9 w-9 flex items-center justify-center rounded-lg border border-gray-200 text-primary hover:bg-gray-100 transition"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}