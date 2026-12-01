"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  Bot,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Zap,
  Settings,
  X,
} from "lucide-react";

const links = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Agents", href: "/agents", icon: Bot },
  { name: "Business Management", href: "/management", icon: BriefcaseBusiness },
  { name: "Analytics & Reports", href: "/analytics", icon: ChartNoAxesCombined },
];

export default function Sidebar({ open, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`fixed z-50 left-0 top-0 h-screen w-[255px] bg-white border-r border-slate-100 p-5 flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}>

        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-2">
            <div className="gradient p-2 rounded-xl text-white">
              <Zap size={23} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#17213d]">
                BizPilot<span className="text-violet-600"> AI</span>
              </h1>
              <p className="text-[10px] text-gray-400 tracking-widest">
                BUSINESS AUTOMATION
              </p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden">
            <X size={21} />
          </button>
        </div>

        <p className="text-xs font-semibold text-gray-400 mb-4">
          WORKSPACE
        </p>

        <nav className="space-y-2">
          {links.map(({ name, href, icon: Icon }) => {
            const active = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 p-3 rounded-xl text-sm font-medium
                  ${active
                    ? "gradient text-white shadow-lg shadow-violet-200"
                    : "text-slate-500 hover:bg-violet-50 hover:text-violet-700"}`}
              >
                <Icon size={19} />
                {name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto">
          <div className="rounded-2xl p-4 bg-gradient-to-br from-indigo-50 to-purple-100 mb-5">
            <Zap className="text-violet-600 mb-2" size={22} />
            <h3 className="font-semibold text-sm">Upgrade your business</h3>
            <p className="text-xs text-gray-500 mt-1">
              Explore smarter automation.
            </p>
            <button className="mt-3 text-xs font-semibold text-violet-700">
              Explore features →
            </button>
          </div>

          <div className="flex items-center gap-3 border-t pt-4">
            <div className="gradient rounded-full w-10 h-10 flex items-center justify-center text-white font-bold">
              AD
            </div>
            <div>
              <p className="text-sm font-semibold">Admin User</p>
              <p className="text-xs text-gray-400">Business Owner</p>
            </div>
            <Settings className="ml-auto text-gray-400" size={18} />
          </div>
        </div>
      </aside>
    </>
  );
}
