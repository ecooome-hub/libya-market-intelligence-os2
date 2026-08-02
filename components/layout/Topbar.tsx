export default function Topbar() {
  return (
    <div className="h-16 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-6">
      <div>
        <h2 className="text-white text-xl font-bold">
          Dashboard
        </h2>

        <p className="text-slate-400 text-sm">
          Welcome back to Libya Market Intelligence OS
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition">
          AI Assistant
        </button>

        <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition">
          New Report
        </button>
      </div>
    </div>
  );
}