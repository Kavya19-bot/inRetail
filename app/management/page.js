"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { useBusinessData } from "@/lib/storage";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

const tabs = ["Customers", "Leads", "Appointments", "Inventory", "Invoices"];

const fields = {
  Customers: ["name", "email", "phone", "status"],
  Leads: ["name", "email", "source", "status"],
  Appointments: ["name", "service", "date", "time", "status"],
  Inventory: ["name", "category", "stock", "price"],
  Invoices: ["customer", "amount", "date", "status"],
};

const keys = {
  Customers: "customers",
  Leads: "leads",
  Appointments: "appointments",
  Inventory: "inventory",
  Invoices: "invoices",
};

const emptyRecord = {
  Customers: { name: "", email: "", phone: "", status: "Active" },
  Leads: { name: "", email: "", source: "Website", status: "New" },
  Appointments: { name: "", service: "", date: "", time: "", status: "Pending" },
  Inventory: { name: "", category: "", stock: 0, price: 0 },
  Invoices: { customer: "", amount: 0, date: "", status: "Pending" },
};

export default function Management() {
  const { data, setData, ready } = useBusinessData();
  const [tab, setTab] = useState("Customers");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const key = keys[tab];
  const rows = data[key] || [];

  const filtered = rows.filter(row => {
    const matchesSearch = Object.values(row).some(value =>
      String(value).toLowerCase().includes(search.toLowerCase())
    );

    const status = row.status || "All";
    return matchesSearch && (filter === "All" || status === filter);
  });

  function openAdd() {
    setEditing(null);
    setForm({ ...emptyRecord[tab] });
    setModal(true);
  }

  function openEdit(row) {
    setEditing(row.id);
    setForm({ ...row });
    setModal(true);
  }

  function saveRecord(e) {
    e.preventDefault();

    const record = {
      ...form,
      id: editing ?? Date.now(),
    };

    setData(prev => ({
      ...prev,
      [key]: editing
        ? prev[key].map(item => item.id === editing ? record : item)
        : [...prev[key], record],
    }));

    setModal(false);
  }

  function deleteRecord(id) {
    if (!confirm("Are you sure you want to delete this record?")) return;

    setData(prev => ({
      ...prev,
      [key]: prev[key].filter(item => item.id !== id),
    }));
  }

  if (!ready) {
    return <AppShell><p>Loading business records...</p></AppShell>;
  }

  return (
    <AppShell>
      <div className="flex flex-wrap justify-between gap-4 mb-7">
        <div>
          <p className="text-sm text-gray-400">Workspace / Management</p>
          <h1 className="text-3xl font-bold mt-2">Business Management</h1>
          <p className="text-sm text-gray-500 mt-2">
            Manage your business records in one place.
          </p>
        </div>

        <button onClick={openAdd}
          className="gradient text-white px-5 py-3 rounded-xl flex items-center gap-2 text-sm">
          <Plus size={18}/> Add {tab.slice(0, -1)}
        </button>
      </div>

      <div className="card p-3 mb-6 flex gap-2 overflow-x-auto">
        {tabs.map(item => (
          <button key={item}
            onClick={() => {
              setTab(item);
              setFilter("All");
              setSearch("");
            }}
            className={`px-5 py-3 rounded-xl whitespace-nowrap text-sm font-medium ${
              tab === item
                ? "gradient text-white"
                : "text-gray-500 hover:bg-violet-50"
            }`}>
            {item}
          </button>
        ))}
      </div>

      <div className="card p-5">
        <div className="flex flex-col sm:flex-row gap-3 justify-between mb-6">
          <div className="flex items-center border rounded-xl px-3 py-2 flex-1 max-w-md">
            <Search size={18} className="text-gray-400"/>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`Search ${tab.toLowerCase()}...`}
              className="outline-none ml-2 w-full text-sm"
            />
          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="border rounded-xl px-4 py-2 text-sm outline-none"
          >
            <option value="All">All Records</option>
            {["Active", "Inactive", "New", "Qualified", "Converted",
              "Confirmed", "Pending", "Paid", "Overdue"].map(value => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead>
              <tr className="border-b text-xs text-gray-400 uppercase">
                {fields[tab].map(field => (
                  <th key={field} className="p-4">{field}</th>
                ))}
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(row => (
                <tr key={row.id} className="border-b hover:bg-slate-50">
                  {fields[tab].map(field => (
                    <td key={field} className="p-4 text-sm">
                      {field === "amount" || field === "price"
                        ? `₹${Number(row[field]).toLocaleString("en-IN")}`
                        : row[field]}
                    </td>
                  ))}

                  <td className="p-4">
                    <div className="flex gap-3">
                      <button onClick={() => openEdit(row)}
                        className="text-blue-600">
                        <Pencil size={17}/>
                      </button>
                      <button onClick={() => deleteRecord(row.id)}
                        className="text-red-500">
                        <Trash2 size={17}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={fields[tab].length + 1}
                    className="text-center p-10 text-gray-400">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-400 mt-5">
          Showing {filtered.length} of {rows.length} records
        </p>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/40 z-[100] flex items-center justify-center p-4">
          <form onSubmit={saveRecord}
            className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                {editing ? "Edit" : "Add"} {tab.slice(0, -1)}
              </h2>
              <button type="button" onClick={() => setModal(false)}>
                <X/>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {fields[tab].map(field => (
                <div key={field}>
                  <label className="block text-sm font-medium mb-2 capitalize">
                    {field}
                  </label>

                  {field === "status" ? (
                    <select
                      value={form[field] ?? ""}
                      onChange={e => setForm({...form, [field]: e.target.value})}
                      className="w-full border rounded-xl p-3 outline-none"
                    >
                      {(tab === "Customers"
                        ? ["Active", "Inactive"]
                        : tab === "Leads"
                        ? ["New", "Qualified", "Converted"]
                        : tab === "Appointments"
                        ? ["Pending", "Confirmed", "Cancelled"]
                        : ["Pending", "Paid", "Overdue"]
                      ).map(option => <option key={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input
                      required
                      type={
                        ["stock", "price", "amount"].includes(field)
                          ? "number"
                          : field === "date" ? "date" : "text"
                      }
                      value={form[field] ?? ""}
                      onChange={e => setForm({
                        ...form,
                        [field]: ["stock", "price", "amount"].includes(field)
                          ? Number(e.target.value)
                          : e.target.value
                      })}
                      className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-violet-300"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-7">
              <button type="button" onClick={() => setModal(false)}
                className="border rounded-xl py-3 flex-1">
                Cancel
              </button>
              <button type="submit"
                className="gradient text-white rounded-xl py-3 flex-1">
                {editing ? "Update Record" : "Save Record"}
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}