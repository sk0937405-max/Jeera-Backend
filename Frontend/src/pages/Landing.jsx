
import React, { useState } from "react";
import {
  Layers3,
  ArrowRight,
  Menu,
  X,
  LayoutDashboard,
  Users,
  BarChart3,
  Zap,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const Landing = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: LayoutDashboard,
      title: "Task Management",
      desc: "Create, assign and manage all your tasks in one place.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      desc: "Bring your team together and work towards common goals.",
    },
    {
      icon: BarChart3,
      title: "Project Tracking",
      desc: "Track your project progress and stay updated.",
    },
    {
      icon: Zap,
      title: "Fast Workflow",
      desc: "Manage your daily work with simple workflows.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Workspace",
      desc: "Keep your projects and team data organized.",
    },
    {
      icon: CheckCircle2,
      title: "Easy Management",
      desc: "Manage projects and tasks without complexity.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090f] text-white">

      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <a href="#" className="flex items-center gap-2">
            <div className="bg-violet-600 p-2 rounded-lg">
              <Layers3 size={23} />
            </div>
            <h1 className="text-2xl font-bold">
              Jeera<span className="text-violet-400">.</span>
            </h1>
          </a>

          <div className="hidden md:flex gap-8 text-gray-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#about" className="hover:text-white">About</a>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <a href="/login" className="text-gray-300 hover:text-white">
              Login
            </a>
            <a
              href="/register"
              className="bg-violet-600 px-5 py-3 rounded-lg hover:bg-violet-500"
            >
              Get Started
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col gap-5 p-6 bg-[#11111a]">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="/login">Login</a>
            <a href="/register">Get Started</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-28 text-center overflow-hidden">

        <div className="absolute w-96 h-96 bg-violet-600/20 blur-[120px] rounded-full left-1/2 -translate-x-1/2 top-0" />

        <div className="relative max-w-4xl mx-auto">

          <span className="inline-block border border-violet-500/30 bg-violet-500/10 text-violet-300 px-4 py-2 rounded-full text-sm mb-8">
            Your team's workspace, reimagined
          </span>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Work smarter.
            <br />
            Build better.
            <br />
            <span className="text-violet-400">Together.</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto mt-7 text-lg leading-8">
            Plan projects, manage tasks and collaborate with your team.
            Everything you need to get work done in one place.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <a
              href="/login"
              className="bg-violet-600 px-7 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-violet-500"
            >
              Get Started <ArrowRight size={18} />
            </a>

            <a
              href="#features"
              className="border border-white/20 px-7 py-4 rounded-xl hover:bg-white/5"
            >
              Explore Features
            </a>
          </div>
        </div>

        {/* Dashboard Preview */}
        <div className="relative max-w-5xl mx-auto mt-20">
          <div className="bg-[#13131d] border border-white/10 rounded-2xl p-6 shadow-2xl text-left">

            <div className="flex justify-between items-center border-b border-white/10 pb-5">
              <h2 className="font-bold text-xl">Jeera Workspace</h2>
              <span className="text-green-400 text-sm">● Active</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-7">
              {[
                ["Total Tasks", "48"],
                ["In Progress", "12"],
                ["Completed", "28"],
                ["Team Members", "08"],
              ].map(([label, value]) => (
                <div key={label} className="bg-white/5 p-5 rounded-xl">
                  <p className="text-gray-400 text-sm">{label}</p>
                  <h3 className="text-3xl font-bold mt-2 text-violet-400">
                    {value}
                  </h3>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-semibold mb-5">Recent Tasks</h3>

              {[
                ["Design Landing Page", "In Progress"],
                ["Build Authentication API", "In Progress"],
                ["Fix Dashboard Bugs", "To Do"],
                ["Deploy Application", "Completed"],
              ].map(([task, status]) => (
                <div
                  key={task}
                  className="flex justify-between items-center border-b border-white/5 py-4 text-sm"
                >
                  <span>{task}</span>
                  <span className="text-violet-400">{status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-[#0e0e16] px-6 py-24">

        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-violet-400 uppercase tracking-widest text-sm">
              Features
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4">
              Everything your team needs.
            </h2>

            <p className="text-gray-400 mt-5">
              Powerful tools to make project management simple and efficient.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">

            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="border border-white/10 bg-white/[0.02] p-8 rounded-2xl hover:border-violet-500/50 transition"
              >
                <div className="bg-violet-500/10 text-violet-400 w-12 h-12 flex items-center justify-center rounded-xl">
                  <Icon size={24} />
                </div>

                <h3 className="text-xl font-semibold mt-6">
                  {title}
                </h3>

                <p className="text-gray-400 mt-3 leading-7">
                  {desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="px-6 py-24">
        <div className="max-w-5xl mx-auto text-center bg-gradient-to-r from-violet-700/30 to-indigo-700/20 border border-violet-500/20 rounded-3xl py-20 px-6">

          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to work smarter?
          </h2>

          <p className="text-gray-300 mt-6">
            Bring your team and projects together with Jeera.
          </p>

          <a
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-black font-semibold px-7 py-4 rounded-xl mt-9 hover:bg-gray-200"
          >
            Get Started Now <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">
          <h2 className="text-2xl font-bold">
            Jeera<span className="text-violet-400">.</span>
          </h2>

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Jeera. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
