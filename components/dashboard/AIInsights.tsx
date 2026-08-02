export default function AIInsights() {
  const insights = [
    {
      type: "success",
      title: "Revenue increased by 22%",
      description: "Sales are growing faster than last week.",
    },
    {
      type: "warning",
      title: "Electric Shaver CTR dropped",
      description: "Ad engagement decreased by 18%.",
    },
    {
      type: "danger",
      title: "Landing Page Conversion is low",
      description: "Conversion rate is below expected average.",
    },
    {
      type: "success",
      title: "Increase Car Air Mattress budget",
      description: "Current ROAS is the highest this week.",
    },
  ];

  const getColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-green-500 bg-green-500/10 text-green-400";
      case "warning":
        return "border-yellow-500 bg-yellow-500/10 text-yellow-400";
      case "danger":
        return "border-red-500 bg-red-500/10 text-red-400";
      default:
        return "border-slate-700 bg-slate-800 text-white";
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-bold text-white">
        AI Insights
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        AI recommendations based on your business data
      </p>

      <div className="mt-6 space-y-4">
        {insights.map((item, index) => (
          <div
            key={index}
            className={`rounded-xl border p-4 ${getColor(item.type)}`}
          >
            <h3 className="font-semibold">
              {item.title}
            </h3>

            <p className="mt-1 text-sm opacity-80">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}