"use client";

import AppShell from "@/components/AppShell";
import StatCard from "@/components/StatCard";
import { RevenueChart, AgentPieChart } from "@/components/Charts";
import { useBusinessData } from "@/lib/storage";
import {
  Users, Target, CalendarDays, Package,
  Receipt, IndianRupee, ArrowUpRight, Clock
} from "lucide-react";

export default function Dashboard() {
  const { data } = useBusinessData();

  const pending = data.invoices.filter(i => i.status !== "Paid").length;
  const revenue = data.invoices
    .filter(i => i.status === "Paid")
    .reduce((sum, i) => sum + Number(i.amount), 0);

  const stats = [
    { title: "Total Customers", value: data.customers.length, change: "+12.5% this month", icon: Users, color: "bg-blue-100 text-blue-600" },
    { title: "Active Leads", value: data.leads.length, change: "+8.2% this month", icon: Target, color: "bg-purple-100 text-purple-600" },
    { title: "Appointments", value: data.appointments.length, change: "+5.4% this month", icon: CalendarDays, color: "bg-orange-100 text-orange-600" },
    { title: "Products", value: data.inventory.length, change: "Inventory tracked", icon: Package, color: "bg-green-100 text-green-600" },
    { title: "Pending Invoices", value: pending, change: "Requires attention", icon: Receipt, color: "bg-pink-100 text-pink-600" },
    { title: "Collected Revenue", value: `₹${revenue.toLocaleString("en-IN")}`, change: "Paid invoices", icon: IndianRupee, color: "bg-indigo-100 text-indigo-600" },
  ];

  const activities = [
    ["New customer registered", "Aarav Sharma", "10 minutes ago"],
    ["New lead received", "Vikram Enterprises", "35 minutes ago"],
    ["Invoice generated", "INV-2026-004", "1 hour ago"],
    ["Appointment confirmed", "Priya Nair", "2 hours ago"],
  ];

  return (
    <AppShell>
      <div className="flex flex-wrap justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-gray-400">Workspace / Dashboard</p>
          <h1 className="text-3xl font-bold mt-2">Business Overview</h1>
          <p className="text-sm text-gray-500 mt-2">Welcome back! Here's what's happening today.</p>
        </div>
        <button className="gradient text-white rounded-xl px-5 py-3 text-sm">
          + Create Report
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {stats.map((s, i) => <StatCard key={i} {...s}/>)}
      </div>

      <div className="grid xl:grid-cols-3 gap-5 mt-7">
        <div className="xl:col-span-2">
          <RevenueChart/>
        </div>
        <AgentPieChart/>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mt-7">
        <div className="card p-6">
          <h3 className="font-bold text-lg">Recent Activities</h3>
          <div className="mt-5 space-y-5">
            {activities.map((a, i) => (
              <div key={i} className="flex gap-3 items-center">
                <div className="bg-violet-100 p-3 rounded-xl">
                  <ArrowUpRight className="text-violet-600" size={18}/>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{a[0]}</p>
                  <p className="text-xs text-gray-500">{a[1]}</p>
                </div>
                <span className="text-xs text-gray-400">{a[2]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-bold text-lg">Notifications</h3>
          <div className="space-y-5 mt-5">
            <div className="flex gap-3">
              <div className="bg-orange-100 p-3 rounded-xl text-orange-600"><Package size={19}/></div>
              <div>
                <p className="text-sm font-semibold">Low inventory alert</p>
                <p className="text-xs text-gray-500">Wireless Mouse has only 8 units remaining.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-pink-100 p-3 rounded-xl text-pink-600"><Receipt size={19}/></div>
              <div>
                <p className="text-sm font-semibold">Pending invoices</p>
                <p className="text-xs text-gray-500">{pending} invoices need attention.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Clock size={19}/></div>
              <div>
                <p className="text-sm font-semibold">Upcoming appointments</p>
                <p className="text-xs text-gray-500">{data.appointments.length} appointments are scheduled.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}