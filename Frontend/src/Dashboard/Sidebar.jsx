import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from "axios"
import {toast} from "react-hot-toast"

import {
  Settings,
  LogOut
} from 'lucide-react'

const Sidebar = ({ links }) => {

  const nav = useNavigate()

  

  return (

    <div className="flex flex-col justify-between min-h-[calc(100vh-120px)]">

      {/* Main Menu */}
      <div>

        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 px-4">
          Main Menu
        </p>

        <div className="space-y-2">

          {links.map((item, index) => {

            const Icon = item.icon

            return (

              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600'
                  }`
                }
              >

                <Icon size={21} />

                <span className="font-semibold text-sm">
                  {item.label}
                </span>

              </NavLink>

            )

          })}

        </div>

      </div>


      {/* Bottom Menu */}
      <div className="border-t border-slate-200 pt-5 space-y-2">

        {/* Settings */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all ${
              isActive
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600'
            }`
          }
        >

          <Settings size={21} />

          <span className="font-semibold text-sm">
            Settings
          </span>

        </NavLink>


        {/* Logout */}
        <button
          onClick={()=>{
            axios.post(import.meta.env.VITE_BACKEND_URL+"/api/auth/logout", {} ,{withCredentials : true})
            .then((res)=>{
              toast.success("Logout Successfully")
              nav("/login")

            })
          }}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-500 hover:bg-red-50 transition-all"
        >

          <LogOut size={21} />

          <span className="font-semibold text-sm">
            Logout
          </span>

        </button>

      </div>

    </div>

  )

}

export default Sidebar