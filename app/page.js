
import Link from "next/link";
import {
  ArrowRight, Bot, Users, CalendarDays, Package,
  Receipt, MessageCircle, Zap, ShieldCheck, TrendingUp,
  Headset, CheckCircle2
} from "lucide-react";

const features = [
  { icon: Headset, title: "Customer Support", text: "Provide faster responses and improve customer satisfaction." },
  { icon: Users, title: "Lead Management", text: "Organize leads and track potential business opportunities." },
  { icon: CalendarDays, title: "Smart Scheduling", text: "Manage appointments and automate reminders." },
  { icon: Package, title: "Inventory Tracking", text: "Monitor products and stock availability." },
  { icon: Receipt, title: "Invoice Automation", text: "Track invoices and simplify payment follow-ups." },
  { icon: MessageCircle, title: "FAQ Assistant", text: "Answer common customer questions automatically." },
];

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      <nav className="h-20 px-6 md:px-14 flex items-center justify-between border-b">
        <h1 className="text-2xl font-bold text-slate-900">
          BizPilot<span className="text-violet-600"> AI</span>
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-slate-600">
          <a href="#features">Features</a>
          <a href="#agents">AI Agents</a>
          <a href="#benefits">Benefits</a>
        </div>

        <Link href="/dashboard"
          className="gradient text-white px-5 py-3 rounded-xl text-sm font-semibold">
          Launch Dashboard →
        </Link>
      </nav>

      <section className="px-6 md:px-14 py-16 md:py-24 bg-gradient-to-br from-white via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-violet-700 bg-violet-100 rounded-full px-4 py-2 text-xs font-semibold">
              <Zap size={15} /> INTELLIGENT BUSINESS AUTOMATION
            </span>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mt-6 text-slate-900">
              Run Your Business.
              <span className="gradient-text"> Automate the Rest.</span>
            </h2>

            <p className="text-slate-500 mt-6 leading-8">
              Simplify everyday operations with intelligent automation.
              Manage customers, leads, appointments, inventory and invoices
              from one powerful business platform.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="/dashboard"
                className="gradient text-white rounded-xl px-7 py-4 font-semibold flex items-center gap-2">
                Get Started <ArrowRight size={18} />
              </Link>

              <a href="#features"
                className="border rounded-xl px-7 py-4 font-semibold text-slate-700">
                Explore Features
              </a>
            </div>

            <div className="flex gap-6 mt-10 text-sm text-slate-500">
              <span><CheckCircle2 className="inline text-green-500 mr-1" size={17}/> Easy management</span>
              <span><CheckCircle2 className="inline text-green-500 mr-1" size={17}/> Smart automation</span>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000"
              alt="Business analytics dashboard"
              className="rounded-3xl shadow-2xl w-full object-cover"
            />

            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white p-5 rounded-2xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-xl">
                  <TrendingUp className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Business growth</p>
                  <p className="text-xl font-bold">+28.5%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-14 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-violet-600 font-semibold text-sm">ABOUT BIZPILOT AI</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            One Platform. Smarter Business.
          </h2>
          <p className="text-gray-500 leading-7 mt-5">
            BizPilot AI brings essential business operations together in
            one centralized workspace. Its automation agents help businesses
            reduce repetitive tasks, improve productivity and make informed
            decisions.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          {[
            { icon: Zap, title: "Save Time", text: "Reduce repetitive administrative work." },
            { icon: ShieldCheck, title: "Stay Organized", text: "Keep business information in one place." },
            { icon: TrendingUp, title: "Grow Faster", text: "Understand performance through analytics." },
          ].map((item, i) => (
            <div key={i} className="card p-7 text-center hover:-translate-y-1 transition">
              <item.icon className="mx-auto text-violet-600" size={32} />
              <h3 className="font-bold text-lg mt-4">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="bg-[#f8f8fd] py-20 px-6 md:px-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-violet-600 text-sm font-bold">WHAT WE OFFER</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">Everything Your Business Needs</h2>
            <p className="text-gray-500 mt-3">Powerful tools for everyday operations.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {features.map((feature, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border hover:shadow-xl hover:-translate-y-1 transition">
                <div className="bg-violet-100 w-12 h-12 rounded-xl flex items-center justify-center">
                  <feature.icon className="text-violet-700" />
                </div>
                <h3 className="font-bold text-lg mt-5">{feature.title}</h3>
                <p className="text-sm text-gray-500 mt-2 leading-6">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="agents" className="py-20 px-6 md:px-14 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000"
          alt="Artificial intelligence technology"
          className="rounded-3xl w-full h-80 object-cover"
        />

        <div>
          <p className="text-violet-600 font-bold text-sm">INTELLIGENT AUTOMATION</p>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">Meet Your AI Business Team</h2>
          <p className="text-gray-500 leading-7 mt-5">
            Six specialized agents assist with customer communication,
            lead tracking, appointments, inventory, invoices and FAQs.
          </p>
          <ul className="space-y-3 mt-6 text-sm text-slate-600">
            {features.map((f, i) => (
              <li key={i}><CheckCircle2 className="inline text-green-500 mr-2" size={17}/>{f.title}</li>
            ))}
          </ul>
          <Link href="/agents" className="inline-block gradient text-white px-6 py-3 rounded-xl mt-8">
            Explore AI Agents →
          </Link>
        </div>
      </section>

      <section id="benefits" className="gradient text-white py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">Ready to simplify your business?</h2>
        <p className="mt-4 text-white/80">Bring your daily business operations together.</p>
        <Link href="/dashboard" className="inline-block bg-white text-violet-700 font-bold px-7 py-4 rounded-xl mt-8">
          Get Started <ArrowRight className="inline" size={18}/>
        </Link>
      </section>

      <footer className="bg-slate-950 text-white text-center py-7 text-sm">
        © 2026 BizPilot AI. All rights reserved.
      </footer>
    </div>
  );
}
