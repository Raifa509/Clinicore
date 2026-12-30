import { ArrowLeft, BadgeCheck, CalendarClock, Camera, Trash, User, UserPlus } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

const specialityOptions = ["General Medicine", "Cardiology", "Dermatology", "Neurology"]
const languageOptions = ["English", "Arabic", "Hindi", "Urdu", "Malayalam", "Tamil", "Tagalog", "French"]
const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const MAX_PHOTO_SIZE = 2 * 1024 * 1024

const initialForm = {
    firstName: '', lastName: '', gender: '', dateOfBirth: '', nationality: '',
    phone: '', email: '', address: '',
    speciality: '', qualification: '', experience: '', licenseNumber: '', licenseAuthority: '', licenseExpiry: '',
    languages: [], bio: '',
    consultationFee: '', consultationDuration: '30', roomNumber: '',
    workingDays: [], startTime: '09:00', endTime: '17:00',
    isActive: true
}

const inputClass = "w-full px-3 py-2 text-sm font-normal bg-white border border-gray-200 rounded-lg focus:border-primary focus:outline-none transition"
const chipClass = (selected) => `px-3 py-1.5 rounded-full text-sm border cursor-pointer transition ${selected
    ? 'bg-primary text-white border-primary'
    : 'bg-white text-gray-600 border-gray-200 hover:border-primary'}`

function Section({ title, icon: Icon, children }) {
    return (
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-primary mb-4">
                <Icon size={19} />{title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
        </section>
    )
}

function Field({ label, required, full, children }) {
    return (
        <label className={`flex flex-col gap-1.5 text-sm font-semibold text-gray-700 ${full ? 'md:col-span-2' : ''}`}>
            <span>{label} {required && <span className="text-red-500">*</span>}</span>
            {children}
        </label>
    )
}

export default function NewDoctorPage() {
    const navigate = useNavigate()
    const [form, setForm] = useState(initialForm)
    const [photo, setPhoto] = useState(null)
    const [preview, setPreview] = useState('')

    useEffect(() => {
        if (!photo) {
            setPreview('')
            return
        }
        const url = URL.createObjectURL(photo)
        setPreview(url)
        return () => URL.revokeObjectURL(url)
    }, [photo])

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const toggleItem = (key, item) => {
        setForm((prev) => ({
            ...prev,
            [key]: prev[key].includes(item) ? prev[key].filter((value) => value !== item) : [...prev[key], item]
        }))
    }

    const handlePhoto = (e) => {
        const file = e.target.files[0]
        e.target.value = '' // lets the same file be picked again
        if (!file) return
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            toast.error('Please upload a JPG, PNG or WEBP image')
            return
        }
        if (file.size > MAX_PHOTO_SIZE) {
            toast.error('Image must be 2 MB or smaller')
            return
        }
        setPhoto(file)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (form.languages.length === 0) return toast.error('Select at least one language')
        if (form.workingDays.length === 0) return toast.error('Select at least one working day')
        if (form.endTime <= form.startTime) return toast.error('End time must be after start time')

        const data = new FormData()
        Object.entries(form).forEach(([key, value]) => {
            if (Array.isArray(value)) value.forEach((item) => data.append(key, item))
            else data.append(key, typeof value === 'string' ? value.trim() : value)
        })
        if (photo) data.append('photo', photo)

        // TODO: send `data` to your API, then navigate('/admin/doctors')
        console.log(Object.fromEntries(data), form.languages, form.workingDays)
        toast.info('Not saved yet: connect the doctor API')
    }

    const input = (name, props = {}) => (
        <input name={name} value={form[name]} onChange={handleChange} className={inputClass} {...props} />
    )

    return (
        <>
            <button type="button" onClick={() => navigate('/admin/doctors')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary cursor-pointer mb-2">
                <ArrowLeft size={16} />Back to Doctors
            </button>
            <h1 className="text-2xl flex items-center gap-2 font-semibold text-primary">
                <UserPlus size={25} />New Doctor
            </h1>
            <p className="text-gray-500">Add a doctor's profile, credentials and schedule</p>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[280px_1fr] items-start gap-5 mt-5">
                {/* photo + status */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col items-center gap-3 lg:sticky lg:top-4">
                    <label className="relative h-36 w-36 flex items-center justify-center rounded-full bg-gray-100 text-primary border-2 border-dashed border-gray-300 cursor-pointer hover:border-primary focus-within:border-primary transition">
                        {preview
                            ? <img src={preview} alt="Doctor preview" className="h-full w-full rounded-full object-cover" />
                            : <User size={56} />}
                        <span className="absolute bottom-1 right-1 h-9 w-9 flex items-center justify-center rounded-full bg-primary text-white shadow">
                            <Camera size={17} />
                        </span>
                        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhoto} aria-label="Upload doctor photo" className="sr-only" />
                    </label>
                    <p className="text-sm font-semibold text-gray-700">Upload photo</p>
                    <p className="text-xs text-gray-400">JPG, PNG or WEBP, up to 2 MB</p>
                    {photo && (
                        <button type="button" onClick={() => setPhoto(null)} className="flex items-center gap-1 text-sm text-red-500 cursor-pointer">
                            <Trash size={14} />Remove
                        </button>
                    )}
                    <div className="w-full flex items-center justify-between bg-gray-100 rounded-xl px-4 py-3 mt-2">
                        <span className="text-sm font-semibold text-gray-700">{form.isActive ? 'Active' : 'Inactive'}</span>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={form.isActive}
                            aria-label="Active status"
                            onClick={() => setForm((prev) => ({ ...prev, isActive: !prev.isActive }))}
                            className={`relative h-6 w-11 rounded-full cursor-pointer transition-colors ${form.isActive ? 'bg-primary' : 'bg-gray-300'}`}
                        >
                            <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${form.isActive ? 'translate-x-5' : 'translate-x-0'}`} />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col gap-5 min-w-0">
                    <Section title="Personal & Contact" icon={User}>
                        <Field label="First Name" required>{input('firstName', { required: true })}</Field>
                        <Field label="Last Name" required>{input('lastName', { required: true })}</Field>
                        <Field label="Gender" required>
                            <select name="gender" required value={form.gender} onChange={handleChange} className={inputClass}>
                                <option value="" disabled>Select gender</option>
                                <option>Female</option>
                                <option>Male</option>
                            </select>
                        </Field>
                        <Field label="Date of Birth">{input('dateOfBirth', { type: 'date' })}</Field>
                        <Field label="Phone Number" required>{input('phone', { type: 'tel', required: true, placeholder: '+971 50 000 0000' })}</Field>
                        <Field label="Email" required>{input('email', { type: 'email', required: true, placeholder: 'doctor@clinic.com' })}</Field>
                        <Field label="Nationality">{input('nationality')}</Field>
                        <Field label="Address">{input('address')}</Field>
                    </Section>

                    <Section title="Professional Details" icon={BadgeCheck}>
                        <Field label="Speciality" required>
                            <select name="speciality" required value={form.speciality} onChange={handleChange} className={inputClass}>
                                <option value="" disabled>Select speciality</option>
                                {specialityOptions.map((item) => <option key={item}>{item}</option>)}
                            </select>
                        </Field>
                        <Field label="Qualification" required>{input('qualification', { required: true, placeholder: 'e.g. MBBS, MD' })}</Field>
                        <Field label="Experience (years)" required>{input('experience', { type: 'number', min: 0, max: 70, required: true })}</Field>
                        <Field label="Medical License Number" required>{input('licenseNumber', { required: true })}</Field>
                        <Field label="Licensing Authority" required>
                            <select name="licenseAuthority" required value={form.licenseAuthority} onChange={handleChange} className={inputClass}>
                                <option value="" disabled>Select authority</option>
                                <option>DHA</option>
                                <option>DOH</option>
                                <option>MOHAP</option>
                                <option>Other</option>
                            </select>
                        </Field>
                        <Field label="License Expiry Date" required>{input('licenseExpiry', { type: 'date', required: true })}</Field>

                        <fieldset className="md:col-span-2">
                            <legend className="text-sm font-semibold text-gray-700 mb-2">Languages Known <span className="text-red-500">*</span></legend>
                            <div className="flex flex-wrap gap-2">
                                {languageOptions.map((item) => (
                                    <button key={item} type="button" aria-pressed={form.languages.includes(item)} onClick={() => toggleItem('languages', item)} className={chipClass(form.languages.includes(item))}>
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <Field label="About the Doctor" full>
                            <textarea name="bio" rows={4} maxLength={500} value={form.bio} onChange={handleChange} placeholder="Short profile, areas of interest..." className={inputClass} />
                        </Field>
                    </Section>

                    <Section title="Consultation & Schedule" icon={CalendarClock}>
                        <Field label="Consultation Fee (AED)" required>{input('consultationFee', { type: 'number', min: 0, step: '0.01', required: true })}</Field>
                        <Field label="Appointment Duration">
                            <select name="consultationDuration" value={form.consultationDuration} onChange={handleChange} className={inputClass}>
                                {[15, 20, 30, 45, 60].map((item) => <option key={item} value={item}>{item} minutes</option>)}
                            </select>
                        </Field>
                        <Field label="Room Number">{input('roomNumber')}</Field>

                        <fieldset className="md:col-span-2">
                            <legend className="text-sm font-semibold text-gray-700 mb-2">Working Days <span className="text-red-500">*</span></legend>
                            <div className="flex flex-wrap gap-2">
                                {weekDays.map((item) => (
                                    <button key={item} type="button" aria-pressed={form.workingDays.includes(item)} onClick={() => toggleItem('workingDays', item)} className={chipClass(form.workingDays.includes(item))}>
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <Field label="Start Time" required>{input('startTime', { type: 'time', required: true })}</Field>
                        <Field label="End Time" required>{input('endTime', { type: 'time', required: true })}</Field>
                    </Section>

                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={() => navigate('/admin/doctors')} className="px-5 py-2 rounded-lg border border-gray-200 text-gray-600 cursor-pointer hover:bg-gray-100 transition">
                            Cancel
                        </button>
                        <button type="submit" className="px-5 py-2 rounded-lg bg-primary text-white font-semibold cursor-pointer hover:opacity-90 transition">
                            Save Doctor
                        </button>
                    </div>
                </div>
            </form>
        </>
    )
}