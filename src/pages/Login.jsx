import React, { useState } from 'react'
import { Activity, User, Lock, EyeOff, Eye } from 'lucide-react'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
      <div className="grid grid-cols-3 min-h-screen">
        {/* left */}
        <div className="col-span-2 text-white" style={{ background: "linear-gradient(to right,#0b3d44, #0e7c86 60%, #19b3bf)" }}>
          <div className="flex flex-col  h-full gap-4 px-20 *:pt-30">
            <div className="flex items-center gap-2 text-2xl font-semibold">
              <div>
                 <img src="/logo.png" alt="Logo" className="w-8 h-8 " />
              </div>CliniCore</div>
            <div className="flex flex-col gap-2">
              <h1 className="text-5xl max-w-xl">One calm place to run your clinic.</h1>
              <p className="text-sm mt-4 max-w-xl">Simplify patient management with intelligent scheduling, comprehensive medical histories, and seamless consultation payments—all in one workspace.</p>
            </div>
          </div>
        </div>
        {/* right */}

        <div className="col-span-1  flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl text-brand p-8">

            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold">
                Welcome back
              </h2>
              <p className="mt-2 text-sm text-primary/70">
                Sign in to access your workspace.
              </p>
            </div>

            <form className="space-y-5">

              {/* Username */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-500">
                  Username
                </label>
                <div className="flex items-center rounded-xl border border-white/10 bg-[#102f35] px-4 focus-within:border-[#19b3bf]">
                  <User size={18} className="text-gray-400" />
                  <input
                    type="text"
                    placeholder="Enter your username"
                    className="w-full p-3.5 text-white bg-transparent outline-none
  placeholder:text-gray-500
  autofill:[-webkit-text-fill-color:white]
  autofill:[-webkit-box-shadow:0_0_0px_1000px_#102f35_inset]
  autofill:[transition:background-color_9999s_ease-in-out_0s]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-500">
                  Password
                </label>
                <div className="flex items-center rounded-xl border border-white/10 bg-[#1a363c] px-4 focus-within:border-[#19b3bf]">
                  <Lock size={18} className="text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full p-3.5 text-white bg-transparent outline-none
  placeholder:text-gray-500
  autofill:[-webkit-text-fill-color:white]
  autofill:[-webkit-box-shadow:0_0_0px_1000px_#102f35_inset]
  autofill:[transition:background-color_9999s_ease-in-out_0s]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 transition hover:text-[#19b3bf] cursor-pointer "
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Login button */}
              <button
                type="submit"

                className="w-full mt-6 rounded-xl bg-brand cursor-pointer py-3.5 font-semibold text-white shadow-lg transition hover:brightness-110"
              >
                Sign In
              </button>

            </form>

            <p className="mt-5 text-center text-xs text-gray-500">
              Secure access to your healthcare workspace.
            </p>

          </div>
        </div>
      </div>
    </>
  )
}
