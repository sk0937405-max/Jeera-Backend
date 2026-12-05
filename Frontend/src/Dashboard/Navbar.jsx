import React from 'react'

import {
  Search,
  Bell,
  ChevronDown,
  Layers
} from 'lucide-react'

import { useSelector } from 'react-redux'

const Navbar = () => {

  const user = useSelector(store => store.user)

  return (

    <nav className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-50">

      {/* Logo */}
      <div className="flex items-center gap-3">

        <div className="bg-blue-600 text-white p-2.5 rounded-xl shadow-md shadow-blue-200">
          <Layers size={25} />
        </div>

        <div>

          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Work<span className="text-blue-600">Space</span>
          </h1>

          <p className="text-xs text-slate-400 font-medium">
            Management System
          </p>

        </div>

      </div>


      {/* Search */}
      {["owner", "admin"].includes(user?.role) && (

        <div className="hidden md:flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 w-[40%]">

          <Search size={20} className="text-slate-400" />

          <input
            type="text"
            placeholder={user?.role === "owner" ? "Search Organization..." : "Search Admin..."}
            className="bg-transparent outline-none w-full text-sm text-slate-700"
          />

        </div>

      )}


      {/* Profile */}
      <div className="flex items-center gap-4 md:gap-7">

        {/* Notification */}
        <div className="relative cursor-pointer p-2 hover:bg-slate-100 rounded-xl transition">

          <Bell size={22} className="text-slate-600" />

          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>

        </div>


        {/* User */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-700 uppercase">

            {user?.name?.slice(0, 1) || "U"}

          </div>

          <div className="hidden sm:block">

            <h3 className="font-semibold text-sm text-slate-900">
              {user?.name}
            </h3>

            <p className="text-xs text-slate-500 capitalize">
              {user?.role}
            </p>

          </div>

          <ChevronDown size={17} className="text-slate-500 hidden sm:block" />

        </div>

      </div>

    </nav>

  )

}

export default Navbar