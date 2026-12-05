import React from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

import {
  BriefcaseBusiness,
  Users,
  ClipboardCheck,
  CheckSquare,
  ArrowRight,
  UserCircle,
  LayoutDashboard,
  Building2,
  ShieldCheck
} from 'lucide-react'

import { useSelector } from 'react-redux'

const links = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard"
  },
  {
    label: "Teams",
    icon: Building2,
    path: "/teams"
  },
  {
    label: "Employees",
    icon: ShieldCheck,
    path: "/employees"
  }
]

const AdminDashboard = () => {

  const user = useSelector(store => store.user)

  const stats = [
    {
      title: "Teams",
      value: "8",
      description: "Active teams",
      icon: BriefcaseBusiness,
      color: "blue"
    },
    {
      title: "Employees",
      value: "64",
      description: "58 currently active",
      icon: Users,
      color: "purple"
    },
    {
      title: "Total Tasks",
      value: "186",
      description: "Across all teams",
      icon: ClipboardCheck,
      color: "orange"
    },
    {
      title: "Completed",
      value: "124",
      description: "67% completion rate",
      icon: CheckSquare,
      color: "green"
    }
  ]

  return (

    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <Navbar />

      <div className="flex">

        {/* Sidebar */}
        <aside className="hidden md:block w-64 min-h-[calc(100vh-80px)] bg-white border-r border-slate-200 p-5">

          <Sidebar links={links} />

        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-5 md:p-8">

          {/* Heading */}
          <div className="mb-8">

            <p className="text-sm font-semibold text-blue-600 mb-2">
              ORGANIZATION OVERVIEW
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
              Admin Dashboard
            </h1>

            <p className="text-slate-500 mt-2">
              Manage your teams, employees and tasks from one place.
            </p>

          </div>


          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {stats.map((item, index) => {

              const Icon = item.icon

              const colors = {
                blue: "bg-blue-50 text-blue-600",
                purple: "bg-purple-50 text-purple-600",
                orange: "bg-orange-50 text-orange-600",
                green: "bg-green-50 text-green-600"
              }

              return (

                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="flex items-center justify-between mb-5">

                    <h2 className="font-semibold text-slate-600">
                      {item.title}
                    </h2>

                    <div className={`p-3 rounded-xl ${colors[item.color]}`}>
                      <Icon size={24} />
                    </div>

                  </div>

                  <h1 className="text-4xl font-bold text-slate-900">
                    {item.value}
                  </h1>

                  <p className="text-sm text-slate-500 mt-2">
                    {item.description}
                  </p>

                </div>

              )

            })}

          </div>


          {/* Bottom Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">


            {/* Task Overview */}
            <div className="xl:col-span-2 bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">

              <div className="flex justify-between items-center mb-8">

                <div>

                  <h2 className="text-xl md:text-2xl font-bold text-slate-900">
                    Task Overview
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Current task distribution
                  </p>

                </div>

                <button className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition">
                  View tasks
                  <ArrowRight size={18} />
                </button>

              </div>


              {/* To Do */}
              <div className="mb-8">

                <div className="flex justify-between mb-3">

                  <span className="font-medium text-slate-700">
                    To Do
                  </span>

                  <span className="font-bold text-slate-900">
                    28
                  </span>

                </div>

                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">

                  <div className="bg-slate-400 h-3 rounded-full w-[23%]"></div>

                </div>

              </div>


              {/* In Progress */}
              <div className="mb-8">

                <div className="flex justify-between mb-3">

                  <span className="font-medium text-slate-700">
                    In Progress
                  </span>

                  <span className="font-bold text-slate-900">
                    34
                  </span>

                </div>

                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">

                  <div className="bg-blue-600 h-3 rounded-full w-[28%]"></div>

                </div>

              </div>


              {/* Completed */}
              <div>

                <div className="flex justify-between mb-3">

                  <span className="font-medium text-slate-700">
                    Completed
                  </span>

                  <span className="font-bold text-slate-900">
                    124
                  </span>

                </div>

                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">

                  <div className="bg-emerald-500 h-3 rounded-full w-[67%]"></div>

                </div>

              </div>

            </div>


            {/* User Profile */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">

              <div className="flex items-center gap-3 mb-7">

                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                  <UserCircle size={28} />
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    Your Profile
                  </h2>

                  <p className="text-sm text-slate-500">
                    Account information
                  </p>

                </div>

              </div>


              <div className="space-y-6">

                <div>

                  <p className="text-sm text-slate-500">
                    Name
                  </p>

                  <h3 className="font-bold text-slate-900 mt-1">
                    {user?.name}
                  </h3>

                </div>


                <div>

                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <h3 className="font-semibold text-slate-900 mt-1 break-all">
                    {user?.email}
                  </h3>

                </div>


                <div>

                  <p className="text-sm text-slate-500">
                    Role
                  </p>

                  <span className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-semibold text-sm mt-2 capitalize">
                    {user?.role}
                  </span>

                </div>


                <div>

                  <p className="text-sm text-slate-500">
                    Account Status
                  </p>

                  <span className={`inline-block px-4 py-2 rounded-lg font-semibold text-sm mt-2 ${
                    user?.isActive
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}>
                    {user?.isActive ? 'Active' : 'Inactive'}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>

  )

}

export default AdminDashboard