"use client";

import AppShell from "@/components/AppShell";
import StatCard from "@/components/StatCard";
import {
  RevenueChart,
  PerformanceChart,
} from "@/components/Charts";

import { useBusinessData } from "@/lib/storage";
import {
  IndianRupee,
  Users,
  Target,
  Zap,
  Download,
  TrendingUp,
} from "lucide-react";

export default function Analytics() {
  const { data } = useBusinessData();

  const paidRevenue = data.invoices
    .filter(i => i.status === "Paid")
    .reduce((sum, i) => sum + Number(i.amount), 0);

  const conversion = data.leads.length
    ? Math.round(
        data.leads.filter(l => l.status === "Converted").length /
        data.leads.length * 100
      )
    : 0;

  const metrics = [
    {
      title: "Total Revenue",
      value: `₹${paidRevenue.toLocaleString("en-IN")}`,
      change: "From paid invoices",
      icon: IndianRupee,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Customer Growth",
      value: data.customers.length,
      change: "Registered customers",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Lead Conversion",
      value: `${conversion}%`,
      change: "Converted leads",
      icon: Target,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Automation Agents",
      value: "4 / 6",
      change: "Demo active agents",
      icon: Zap,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  function downloadReport() {
    const report = {
      generatedAt: new Date().toISOString(),
      customers: data.customers,
      leads: data.leads,
      appointments: data.appointments,
      inventory: data.inventory,
      invoices: data.invoices,
      paidRevenue,
      conversion,
    };

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "bizpilot-business-report.json";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <AppShell>
      <div className="flex flex-wrap justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-gray-400">Workspace / Analytics</p>
          <h1 className="text-3xl font-bold mt-2">Analytics & Reports</h1>
          <p className="text-sm text-gray-500 mt-2">
            Monitor business performance and growth.
          </p>
        </div>

        <button onClick={downloadReport}
          className="gradient text-white px-5 py-3 rounded-xl flex items-center gap-2 text-sm">
          <Download size={18}/> Export Report
        </button>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {metrics.map((metric, i) => (
          <StatCard key={i} {...metric}/>
        ))}
      </div>

      <div className="grid xl:grid-cols-3 gap-6 mt-7">
        <div className="xl:col-span-2">
          <RevenueChart/>
        </div>
        <div className="card p-6">
          <h3 className="font-bold">Business Summary</h3>

          <div className="space-y-6 mt-7">
            {[
              ["Customers", data.customers.length],
              ["Leads", data.leads.length],
              ["Appointments", data.appointments.length],
              ["Products", data.inventory.length],
              ["Invoices", data.invoices.length],
            ].map(([name, value]) => (
              <div key={name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">{name}</span>
                  <span className="font-bold">{value}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full">
                  <div
                    className="h-full gradient rounded-full"
                    style={{ width: `${Math.min(100, value * 10)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-7">
        <PerformanceChart/>

        <div className="card p-6">
          <h3 className="font-bold">Automation Insights</h3>
          <p className="text-xs text-gray-400 mt-1">
            Overview of your automation performance
          </p>

          <div className="bg-violet-50 p-5 rounded-2xl mt-6">
            <div className="flex items-center gap-3">
              <Zap className="text-violet-600" size={25}/>
              <div>
                <p className="font-bold">4 Active AI Agents</p>
                <p className="text-xs text-gray-500">
                  Out of 6 available agents
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Lead conversion rate</span>
              <b>{conversion}%</b>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Paid invoices</span>
              <b>{data.invoices.filter(i => i.status === "Paid").length}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Pending invoices</span>
              <b>{data.invoices.filter(i => i.status === "Pending").length}</b>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500">Low-stock products</span>
              <b>{data.inventory.filter(i => Number(i.stock) < 10).length}</b>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mt-7 flex items-center gap-4">
        <div className="bg-green-100 p-3 rounded-xl">
          <TrendingUp className="text-green-600"/>
        </div>
        <div>
          <h3 className="font-bold">Keep growing with BizPilot AI</h3>
          <p className="text-sm text-gray-500 mt-1">
            Review your business data regularly to identify opportunities.
          </p>
        </div>
      </div>
    </AppShell>
  );
}