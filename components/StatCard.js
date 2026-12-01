export default function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="card p-5 hover:shadow-lg transition">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold mt-3 text-slate-800">{value}</h3>
          <p className="text-xs text-green-600 mt-2 font-semibold">{change}</p>
        </div>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={23}/>
        </div>
      </div>
    </div>
  );
}