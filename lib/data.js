export const initialData = {
  customers: [
    { id: 1, name: "Aarav Sharma", email: "aarav@gmail.com", phone: "9876543210", status: "Active" },
    { id: 2, name: "Priya Nair", email: "priya@gmail.com", phone: "9876543211", status: "Active" },
    { id: 3, name: "Rahul Mehta", email: "rahul@gmail.com", phone: "9876543212", status: "Inactive" },
    { id: 4, name: "Ananya Rao", email: "ananya@gmail.com", phone: "9876543213", status: "Active" },
  ],

  leads: [
    { id: 1, name: "Vikram Enterprises", email: "vikram@gmail.com", source: "Website", status: "New" },
    { id: 2, name: "Meera Solutions", email: "meera@gmail.com", source: "Instagram", status: "Qualified" },
    { id: 3, name: "Kiran Technologies", email: "kiran@gmail.com", source: "Referral", status: "Converted" },
  ],

  appointments: [
    { id: 1, name: "Aarav Sharma", service: "Product Demo", date: "2026-11-08", time: "10:30 AM", status: "Confirmed" },
    { id: 2, name: "Priya Nair", service: "Consultation", date: "2026-11-09", time: "02:00 PM", status: "Pending" },
  ],

  inventory: [
    { id: 1, name: "Wireless Keyboard", category: "Electronics", stock: 45, price: 1499 },
    { id: 2, name: "Wireless Mouse", category: "Electronics", stock: 8, price: 799 },
    { id: 3, name: "Laptop Stand", category: "Accessories", stock: 32, price: 1199 },
  ],

  invoices: [
    { id: 1, customer: "Aarav Sharma", amount: 12500, date: "2026-11-05", status: "Paid" },
    { id: 2, customer: "Priya Nair", amount: 8500, date: "2026-11-06", status: "Pending" },
    { id: 3, customer: "Rahul Mehta", amount: 15000, date: "2026-11-06", status: "Overdue" },
  ],
};

export const revenueData = [
  { month: "May", revenue: 32000, expenses: 18000 },
  { month: "Jun", revenue: 45000, expenses: 21000 },
  { month: "Jul", revenue: 39000, expenses: 20000 },
  { month: "Aug", revenue: 58000, expenses: 26000 },
  { month: "Sep", revenue: 52000, expenses: 24000 },
  { month: "Oct", revenue: 76000, expenses: 30000 },
  { month: "Nov", revenue: 68000, expenses: 28000 },
];

export const agents = [
  {
    id: 1,
    name: "Customer Support",
    description: "Automatically responds to customer queries and provides instant assistance.",
    icon: "Headset",
    color: "blue",
    active: true,
  },
  {
    id: 2,
    name: "Lead Management",
    description: "Identifies, tracks and organizes potential customers.",
    icon: "Users",
    color: "purple",
    active: true,
  },
  {
    id: 3,
    name: "Appointment Scheduling",
    description: "Manages bookings, schedules meetings and sends reminders.",
    icon: "CalendarDays",
    color: "orange",
    active: true,
  },
  {
    id: 4,
    name: "Inventory Management",
    description: "Monitors stock levels and identifies low-stock products.",
    icon: "Package",
    color: "green",
    active: false,
  },
  {
    id: 5,
    name: "Invoice Reminders",
    description: "Tracks outstanding invoices and generates payment reminders.",
    icon: "Receipt",
    color: "pink",
    active: true,
  },
  {
    id: 6,
    name: "FAQ Assistant",
    description: "Provides instant answers to frequently asked questions.",
    icon: "MessageCircle",
    color: "indigo",
    active: false,
  },
];