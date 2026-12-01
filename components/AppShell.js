"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="lg:ml-[255px] min-h-screen">
        <Header onMenu={() => setOpen(true)} />
        <main className="p-5 md:p-8 max-w-[1600px] mx-auto animate-appear">
          {children}
        </main>
      </div>
    </div>
  );
}