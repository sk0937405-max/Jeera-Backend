import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

import {
  Building2,
  Users,
  Check,
  Activity,
  ArrowRight,
  Zap,
  LayoutDashboard,
  UsersRound,
  TrendingUp,
  ShieldCheck
} from 'lucide-react'

import { useSelector } from 'react-redux'
import axios from 'axios'

const links = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Organizations", icon: Building2, path: "/organizations" },
  { label: "Administrators", icon: UsersRound, path: "/administrators" },
]

const OwnerDashboard = () => {

  const [analytics, setAnalytics] = useState(null)
  const [allOrg, setAllOrgs] = useState(null)

  console.log(allOrg)

  const user = useSelector(store => store.user)

  useEffect(() => {

    const p = Promise.all([
      axios.get(
        import.meta.env.VITE_BACKEND_URL + "/api/analytics",
        { withCredentials: true }
      ),

      axios.get(
        import.meta.env.VITE_BACKEND_URL + "/api/analytics/getAllOrgsData",
        { withCredentials: true }
      )
    ])

    p.then((arr) => {
      setAnalytics(arr[0].data.data)
      setAllOrgs(arr[1].data.data)
    })

  }, [])

  return (

    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <Navbar />

      {/* Sidebar + Main Content */}
      <div className="flex min-h-[calc(100vh-4rem)]">

        {/* Sidebar */}
        <Sidebar links={links} />

        {/* Main Section */}
        <div className="flex-1 min-w-0">

          {analytics ? (

            <main className="p-5 md:p-8 max-w-[1600px] mx-auto">

              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-950 to-slate-900 rounded-3xl p-7 md:p-10 mb-8 shadow-xl">

                <div className="absolute -right-16 -top-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />

                <div className="absolute right-40 bottom-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />

                <div className="relative z-10">

                  <div className="flex items-center gap-2 text-blue-300 font-semibold text-sm mb-4">
                    <LayoutDashboard size={18} />
                    OWNER CONTROL PANEL
                  </div>

                  <h1 className="text-3xl md:text-4xl font-extrabold text-white">
                    Owner Dashboard
                  </h1>

                  <p className="text-blue-100/70 mt-3 text-sm md:text-base max-w-xl">
                    Welcome back, {user?.name || "Owner"}. Manage your organizations and administrators from one place.
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm text-green-300">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Dashboard is running smoothly
                  </div>

                </div>

              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {/* Organizations */}
                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

                  <div className="flex justify-between items-center mb-6">

                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <Building2 size={26} />
                    </div>

                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Overview
                    </span>

                  </div>

                  <p className="text-slate-500 font-medium text-sm">
                    Organizations
                  </p>

                  <h2 className="text-4xl font-extrabold text-slate-900 mt-2">
                    {analytics.totalOrganization}
                  </h2>

                  <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
                    <TrendingUp size={15} className="text-blue-500" />
                    Total registered organizations
                  </div>

                </div>

                {/* Administrators */}
                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

                  <div className="flex justify-between items-center mb-6">

                    <div className="p-3 bg-purple-100 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-all">
                      <Users size={26} />
                    </div>

                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Users
                    </span>

                  </div>

                  <p className="text-slate-500 font-medium text-sm">
                    Administrators
                  </p>

                  <h2 className="text-4xl font-extrabold text-slate-900 mt-2">
                    {analytics.totalAdmin}
                  </h2>

                  <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
                    <ShieldCheck size={15} className="text-purple-500" />
                    Across all organizations
                  </div>

                </div>

                {/* Active Organizations */}
                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

                  <div className="flex justify-between items-center mb-6">

                    <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl group-hover:bg-emerald-600 group-hover:text-white transition-all">
                      <Check size={26} />
                      
                    </div>

                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Active
                    </span>

                  </div>

                  <p className="text-slate-500 font-medium text-sm">
                    Active Organizations
                  </p>

                  <h2 className="text-4xl font-extrabold text-slate-900 mt-2">
                    {analytics.activeOrganization}
                  </h2>

                  <p className="text-xs font-semibold text-emerald-600 mt-4">
                    {analytics.totalOrganization
                      ? Math.floor(
                          (analytics.activeOrganization / analytics.totalOrganization) * 100
                        )
                      : 0}% organizations active
                  </p>

                </div>

                {/* System Status */}
                <div className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

                  <div className="flex justify-between items-center mb-6">

                    <div className="p-3 bg-orange-100 text-orange-600 rounded-xl group-hover:bg-orange-600 group-hover:text-white transition-all">
                      <Activity size={26} />
                    </div>

                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      System
                    </span>

                  </div>

                  <p className="text-slate-500 font-medium text-sm">
                    System Status
                  </p>

                  <h2 className="text-xl font-extrabold text-emerald-600 mt-3">
                    ● All Operational
                  </h2>

                  <p className="text-xs text-slate-400 mt-4">
                    Everything is running normally
                  </p>

                </div>

              </div>

              {/* Bottom Section */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

                {/* Recent Organizations */}
                <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                  {/* Header */}
                  <div className="p-6 md:p-7 flex items-center justify-between border-b border-slate-100">

                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                        Recent Organizations
                      </h2>

                      <p className="text-sm text-slate-500 mt-2">
                        Recently created organizations
                      </p>
                    </div>

                    <button className="flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all">
                      View all
                      <ArrowRight size={18} />
                    </button>

                  </div>

                  {/* Scrollable Organization List */}
                  <div className="p-6 md:p-7 max-h-[400px] overflow-y-auto scrollbar-none space-y-3">

                    {allOrg?.map((user, index) => {

                      return (
                        <div
                          key={user?._id || index}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/40 transition-all"
                        >
                          
                          <div className="flex items-center gap-4">

                            <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                              {user?.name?.charAt(0)?.toUpperCase() || "O"}
                              <p>
                               
                              </p>
                            </div>

                            <div>
                              <h3 className="font-bold text-slate-900 text-base md:text-lg">
                                {user?.name}
                              </h3>

                              <p className="text-sm text-slate-500 mt-1 capitalize">
                                {user?.role}
                              </p>
                              <p className="text-sm text-slate-500 mt-1 capitalize">
                                {user.adminCount} administrators

                              </p>
                            </div>

                          </div>

                          
                             {/* Organization Status */}
                               <span onClick={()=>{
                                {user.isActive = true}
                               }}
                                 className={`shrink-0 px-4 py-2 rounded-full font-semibold text-xs ${
                                   user?.isActive
                                     ? "bg-emerald-100 text-emerald-700"
                                     : "bg-red-100 text-red-700"
                                 }`}
                               >
                                 {user?.isActive ? "Active" : "Inactive"}
                               </span>
                          

                        </div>
                      )

                    })}

                  </div>

                </div>

                {/* Quick Action */}
                <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 rounded-2xl p-7 text-white shadow-lg flex flex-col justify-between min-h-[280px]">

                  <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-blue-500/20 blur-3xl" />

                  <div className="relative z-10">

                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                      <Zap size={25} className="text-yellow-400" />
                    </div>

                    <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider">
                      Quick Action
                    </p>

                    <h2 className="text-2xl font-bold mt-3">
                      Create a new organization
                    </h2>

                    <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                      Set up a new organization and its administrator from one place.
                    </p>

                  </div>

                  <button className="relative z-10 w-full bg-white text-slate-900 font-bold py-4 rounded-xl mt-8 hover:bg-blue-50 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                    Create Organization
                    <ArrowRight size={18} />
                  </button>

                </div>

              </div>

            </main>

          ) : (

            /* Loading Screen */
            <div className="min-h-[70vh] flex items-center justify-center">

              <div className="text-center">

                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />

                <h2 className="text-slate-600 font-semibold mt-5">
                  Loading Dashboard...
                </h2>

                <p className="text-sm text-slate-400 mt-2">
                  Please wait while we prepare your dashboard.
                </p>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>

  )
}

export default OwnerDashboard