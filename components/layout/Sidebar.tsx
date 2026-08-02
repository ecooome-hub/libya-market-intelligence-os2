export default function Sidebar() {
  const menu = [
    "Dashboard",
    "Products",
    "Competitors",
    "Landing Pages",
    "Orders",
    "Analytics",
    "AI Reports",
    "Settings",
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-6">
      <h2 className="text-white text-lg font-bold mb-8">
        Navigation
      </h2>

      <nav className="space-y-2">
        {menu.map((item) => (
          <button
            key={item}
            className="w-full text-left px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}