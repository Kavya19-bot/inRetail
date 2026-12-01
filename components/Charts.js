"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import { revenueData } from "@/lib/data";

const colors = ["#6955d8", "#a78bfa", "#38bdf8", "#34d399"];

export function RevenueChart() {
  return (
    <div className="card p-5">
      <div className="flex justify-between mb-5">
        <div>
          <h3 className="font-bold">Revenue Overview</h3>
          <p className="text-xs text-gray-400 mt-1">Monthly business revenue</p>
        </div>
        <span className="text-xs bg-violet-50 text-violet-700 px-3 py-2 rounded-lg">
          Last 7 months
        </span>
      </div>

      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7661df" stopOpacity={0.3}/>
                <stop offset="100%" stopColor="#7661df" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false}/>
            <XAxis dataKey="month" axisLine={false} tickLine={false}/>
            <YAxis axisLine={false} tickLine={false}/>
            <Tooltip formatter={(v) => `₹${v.toLocaleString("en-IN")}`}/>
            <Area type="monotone" dataKey="revenue" stroke="#6955d8" fill="url(#revenueFill)" strokeWidth={3}/>
            <Area type="monotone" dataKey="expenses" stroke="#38bdf8" fill="none" strokeWidth={2}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function PerformanceChart() {
  const data = [
    { name: "Customers", value: 85 },
    { name: "Leads", value: 65 },
    { name: "Sales", value: 75 },
    { name: "Automation", value: 92 },
  ];

  return (
    <div className="card p-5">
      <h3 className="font-bold">Business Performance</h3>
      <p className="text-xs text-gray-400 mt-1">Performance index (demo)</p>

      <div className="h-[270px] mt-5">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false}/>
            <XAxis dataKey="name" axisLine={false} tickLine={false}/>
            <YAxis domain={[0, 100]}/>
            <Tooltip/>
            <Bar dataKey="value" fill="#705bd7" radius={[7, 7, 0, 0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function AgentPieChart() {
  const data = [
    { name: "Active", value: 4 },
    { name: "Inactive", value: 2 },
  ];

  return (
    <div className="card p-5">
      <h3 className="font-bold">Agent Status</h3>
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} label>
              {data.map((entry, i) => (
                <Cell key={entry.name} fill={colors[i]}/>
              ))}
            </Pie>
            <Tooltip/>
            <Legend/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}