
import React, { useState } from 'react'
import { User, Lock, EyeOff, Eye } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()
  const handleLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const user = await login(username, password)
      console.log(user)
      const role = user?.role;
      if (role === "Admin") {
        navigate("/admin/dashboard")
      }
      else if (role === "Doctor") {
        navigate("/doctor/dashboard")
      }
      else if (role === "Receptionist") {
        navigate("/receiption/dashboard")
      } else {
        setError("You don't have an assigned role")
      }

    } catch (e) {

      setError(e.response?.data)
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="grid grid-cols-3 min-h-screen bg-white">

      {/* Left branding panel */}
      <div
        className="col-span-2 text-white p-16 flex flex-col justify-between"
        style={{
          background: 'linear-gradient(to right, #0b3d44, #0e7c86 60%, #19b3bf)'
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 text-2xl font-semibold">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-10 h-10"
          />
          CliniCore
        </div>

        {/* Branding content */}
        <div className="max-w-2xl">
          <div className="w-12 h-1 rounded-full bg-white/60 mb-6" />

          <h1 className="text-5xl font-semibold leading-tight">
            One calm place to run your clinic.
          </h1>

          <p className="text-base mt-5 max-w-xl leading-7 text-white/80">
            Simplify patient management with intelligent scheduling,
            comprehensive medical histories, and seamless consultation
            payments — all in one workspace.
          </p>
        </div>

        <p className="text-sm text-white/60">
          © 2026 CliniCore. All rights reserved.
        </p>
      </div>

      {/* Right login panel */}
      <div className="col-span-1 flex items-center justify-center p-10">

        <div className="w-full max-w-md text-brand">

          {/* Heading */}
          <div className="mb-10">
            <h2 className="text-3xl font-semibold text-primary">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Sign in to access your workspace.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleLogin}>

            {/* Username */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-600">
                Username
              </label>

              <div className="flex items-center gap-3 px-4 border border-primary/10 rounded-lg bg-gray-100 focus-within:border-primary transition">
                <User size={18} className="text-gray-400" />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Enter your username"
                  className="w-full py-3.5 bg-transparent text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-600">
                Password
              </label>

              <div className="flex items-center gap-3 px-4 border border-primary/10 rounded-lg bg-gray-100 focus-within:border-primary transition">
                <Lock size={18} className="text-gray-400" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full py-3.5 bg-transparent text-gray-800 outline-none placeholder:text-gray-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-primary transition cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />
                  }
                </button>
              </div>
            </div>
            {
              error && (
                <p className='text-center text-red-600 text-sm'>{error}</p>
              )
            }
            {/* Sign In */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-brand text-white py-3.5 rounded-lg font-semibold hover:brightness-110 transition cursor-pointer shadow-sm"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-xs text-gray-400">
            Secure access to your healthcare workspace.
          </p>

        </div>
      </div>

    </div>
  )
}
