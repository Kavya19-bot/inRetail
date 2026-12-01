"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { agents as initialAgents } from "@/lib/data";
import {
  Headset, Users, CalendarDays, Package,
  Receipt, MessageCircle, Settings, X, Bot, Check
} from "lucide-react";

const icons = {
  Headset, Users, CalendarDays, Package, Receipt, MessageCircle
};

export default function AgentsPage() {
  const [agents, setAgents] = useState(initialAgents);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  function toggleAgent(id) {
    setAgents(prev => prev.map(a =>
      a.id === id ? { ...a, active: !a.active } : a
    ));
  }

  function simulateAI() {
    if (!message.trim()) return;

    setResponse(
      `BizPilot AI: Thank you for your message! I can help you with ${message.toLowerCase()}. Your request has been processed in this demonstration.`
    );
  }

  return (
    <AppShell>
      <div className="mb-8">
        <p className="text-sm text-gray-400">Workspace / AI Agents</p>
        <h1 className="text-3xl font-bold mt-2">AI Business Agents</h1>
        <p className="text-gray-500 text-sm mt-2">
          Manage your intelligent business automation team.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-7">
        <div className="card p-5">
          <p className="text-xs text-gray-400">Total Agents</p>
          <h2 className="text-3xl font-bold mt-2">{agents.length}</h2>
        </div>
        <div className="card p-5">
          <p className="text-xs text-gray-400">Active Agents</p>
          <h2 className="text-3xl font-bold text-green-600 mt-2">
            {agents.filter(a => a.active).length}
          </h2>
        </div>
        <div className="card p-5 col-span-2 md:col-span-1">
          <p className="text-xs text-gray-400">Inactive Agents</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-2">
            {agents.filter(a => !a.active).length}
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {agents.map(agent => {
          const Icon = icons[agent.icon];

          return (
            <div key={agent.id} className="card p-6 hover:shadow-xl transition">
              <div className="flex justify-between items-start">
                <div className="bg-violet-100 text-violet-700 rounded-2xl p-4">
                  <Icon size={27}/>
                </div>

                <span className={`text-xs px-3 py-1 rounded-full ${
                  agent.active
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {agent.active ? "Active" : "Inactive"}
                </span>
              </div>

              <h3 className="font-bold text-lg mt-5">{agent.name}</h3>
              <p className="text-sm text-gray-500 mt-2 min-h-[48px] leading-6">
                {agent.description}
              </p>

              <div className="flex justify-between items-center border-t mt-6 pt-5">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={agent.active}
                    onChange={() => toggleAgent(agent.id)}
                    className="w-4 h-4 accent-violet-600"
                  />
                  Enable agent
                </label>

                <button
                  onClick={() => setSelected(agent)}
                  className="text-violet-700 text-sm font-semibold flex gap-1 items-center"
                >
                  <Settings size={16}/> Configure
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card p-6 mt-8">
        <div className="flex items-center gap-3">
          <div className="gradient text-white p-3 rounded-xl"><Bot size={24}/></div>
          <div>
            <h3 className="font-bold">AI Assistant Playground</h3>
            <p className="text-xs text-gray-500">Try a simulated AI response.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Example: Help me create a customer follow-up..."
            className="border rounded-xl px-4 py-3 flex-1 outline-none focus:ring-2 focus:ring-violet-300"
          />
          <button onClick={simulateAI} className="gradient text-white px-6 py-3 rounded-xl">
            Generate Response
          </button>
        </div>

        {response && (
          <div className="mt-5 bg-violet-50 p-5 rounded-xl text-sm text-slate-700">
            {response}
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex justify-between">
              <h3 className="font-bold text-xl">Configure Agent</h3>
              <button onClick={() => setSelected(null)}><X/></button>
            </div>

            <p className="mt-5 font-semibold">{selected.name}</p>
            <p className="text-sm text-gray-500 mt-2">{selected.description}</p>

            <label className="block text-sm font-medium mt-5 mb-2">
              Agent instructions
            </label>
            <textarea
              className="border rounded-xl p-3 w-full h-28 outline-none focus:ring-2 focus:ring-violet-300"
              defaultValue={`You are the ${selected.name} assistant for BizPilot AI. Help users professionally and accurately.`}
            />

            <button
              onClick={() => setSelected(null)}
              className="gradient text-white w-full py-3 rounded-xl mt-5"
            >
              <Check className="inline mr-2" size={17}/> Save Configuration
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}