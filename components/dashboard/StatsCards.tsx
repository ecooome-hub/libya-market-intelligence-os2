export default function StatsCards() {
  const stats = [
    {
      title: "Products",
      value: "328",
      change: "+12 this week",
    },
    {
      title: "Competitors",
      value: "47",
      change: "+3 today",
    },
    {
      title: "Landing Pages",
      value: "192",
      change: "+8 today",
    },
    {
      title: "Orders Today",
      value: "26",
      change: "+18%",
    },
    {
      title: "Revenue",
      value: "4,920 LYD",
      change: "+22%",
    },
    {
      title: "Profit",
      value: "2,180 LYD",
      change: "+14%",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {stats.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >
          <p className="text-slate-400 text-sm">
            {card.title}
          </p>

          <h2 className="text-3xl font-bold mt-3">
            {card.value}
          </h2>

          <p className="text-green-400 text-sm mt-4">
            {card.change}
          </p>
        </div>
      ))}
    </div>
  );
}