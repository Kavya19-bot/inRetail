"use client";

import { Menu, Search, Bell, ChevronDown } from "lucide-react";

export default function Header({ onMenu }) {
  return (
    <header className="h-[76px] bg-white border-b border-slate-100 flex items-center justify-between px-5 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="lg:hidden">
          <Menu size={23} />
        </button>

        <div className="hidden sm:flex items-center bg-slate-50 rounded-xl px-3 py-2 w-64">
          <Search size={17} className="text-gray-400" />
          <input
            placeholder="Search anything..."
            className="bg-transparent outline-none text-sm ml-2 w-full"
          />
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button className="relative text-slate-500">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-2 h-2" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full gradient flex items-center justify-center text-white font-bold text-xs">
            AD
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">Admin User</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
      </div>
    </header>
  );
}