import React, { useState } from "react";
import toast from "react-hot-toast";

import {
  Layers3,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  LayoutDashboard
} from "lucide-react";

import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const nav = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  // Handle Login
const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const res = await axios.post(
      import.meta.env.VITE_BACKEND_URL + "api/auth/login",
      {
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe
      },
      {
        withCredentials: true
      }
    );

    console.log("Login Response:", res.data);

    toast.success("Login successful!");
    nav("/dashboard");

  } catch (error) {

    console.log("Full Error:", error);

    console.log("Backend Error:", error.response?.data);

    console.log("Status Code:", error.response?.status);

    toast.error(
      error.response?.data?.message || "Something went wrong"
    );

  }
};
  return (

    <div className="min-h-screen bg-slate-50 text-slate-900 flex">

      {/* LEFT SECTION */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-950 to-slate-900 items-center justify-center p-16">

        {/* Background Effects */}
        <div className="absolute w-96 h-96 bg-blue-500/20 blur-[130px] rounded-full top-20 left-20" />

        <div className="absolute w-80 h-80 bg-indigo-500/20 blur-[120px] rounded-full bottom-10 right-10" />

        <div className="relative max-w-lg z-10">

          {/* Logo */}
          <div className="flex items-center gap-3 mb-16">

            <div className="bg-white/10 border border-white/10 p-3 rounded-xl text-white">
              <Layers3 size={28} />
            </div>

            <h1 className="text-3xl font-bold text-white">
              Jeera<span className="text-blue-400">.</span>
            </h1>

          </div>

          {/* Heading */}
          <div className="mb-8">

            <div className="flex items-center gap-2 text-blue-300 font-semibold text-sm mb-5">
              <LayoutDashboard size={18} />
              YOUR WORKSPACE
            </div>

            <h2 className="text-5xl font-bold leading-tight text-white">
              Manage your work.
              <br />

              Organize your team.
              <br />

              <span className="text-blue-400">
                Achieve more.
              </span>
            </h2>

          </div>

          <p className="text-blue-100/70 mt-7 text-lg leading-8">
            Plan projects, manage tasks and collaborate
            with your team using one powerful workspace.
          </p>

          {/* Features */}
          <div className="mt-12 space-y-5">

            {[
              "Manage all your projects in one place",
              "Collaborate with your team easily",
              "Track tasks and project progress",
            ].map((item) => (

              <div key={item} className="flex items-center gap-3">

                <CheckCircle2
                  size={20}
                  className="text-blue-400"
                />

                <span className="text-blue-100/80 text-sm">
                  {item}
                </span>

              </div>

            ))}

          </div>

          {/* Security Badge */}
          <div className="mt-14 inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-3">

            <ShieldCheck className="text-emerald-400" size={22} />

            <span className="text-sm text-blue-100/80">
              Secure & Protected Workspace
            </span>

          </div>

        </div>

      </div>


      {/* RIGHT SECTION */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-12 lg:hidden">

            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-lg text-white shadow-md">
              <Layers3 size={23} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900">
              Jeera<span className="text-blue-600">.</span>
            </h1>

          </div>


          {/* Login Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-7 md:p-9 shadow-xl shadow-slate-200/60">

            {/* Login Heading */}
            <div>

              <p className="text-blue-600 text-sm font-bold tracking-widest">
                WELCOME BACK
              </p>

              <h2 className="text-4xl font-extrabold mt-3 text-slate-900">
                Sign in
              </h2>

              <p className="text-slate-500 mt-3">
                Welcome back! Please enter your details.
              </p>

            </div>


            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
            >

              {/* Email */}
              <div>

                <label className="text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <div className="relative mt-2">

                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 outline-none text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                  />

                </div>

              </div>


              {/* Password */}
              <div>

                <div className="flex justify-between items-center">

                  <label className="text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <a
                    href="/forgot-password"
                    className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    Forgot password?
                  </a>

                </div>

                <div className="relative mt-2">

                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-12 outline-none text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition"
                  >

                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}

                  </button>

                </div>

              </div>


              {/* Remember Me */}
              <div className="flex items-center gap-2">

                <input
                  type="checkbox"
                  id="remember"
                  checked={formData.rememberMe}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rememberMe: e.target.checked,
                    })
                  }
                  className="accent-blue-600 w-4 h-4 cursor-pointer"
                />

                <label
                  htmlFor="remember"
                  className="text-sm text-slate-500 cursor-pointer"
                >
                  Remember me
                </label>

              </div>


              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30 hover:-translate-y-0.5"
              >

                Sign In

                <ArrowRight size={19} />

              </button>

            </form>


            {/* Register Link */}
            <p className="text-center text-sm text-slate-500 mt-9">

              Don't have an account?

              <a
                href="/register"
                className="text-blue-600 font-bold ml-2 hover:text-blue-700"
              >
                Create account
              </a>

            </p>

          </div>


          {/* Footer */}
          <p className="text-center text-xs text-slate-400 mt-8">
            © {new Date().getFullYear()} Jeera. All rights reserved.
          </p>

        </div>

      </div>

    </div>

  );

};

export default Login;