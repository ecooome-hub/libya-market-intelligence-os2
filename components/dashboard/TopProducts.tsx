export default function TopProducts() {
  const products = [
    {
      name: "Electric Shaver",
      orders: 324,
      revenue: "18,900 LYD",
    },
    {
      name: "Car Air Mattress",
      orders: 201,
      revenue: "12,450 LYD",
    },
    {
      name: "Lint Remover",
      orders: 167,
      revenue: "8,920 LYD",
    },
    {
      name: "Mini Blender",
      orders: 119,
      revenue: "6,380 LYD",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-bold text-white">
        Top Winning Products
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        Best performing products this week
      </p>

      <div className="mt-6 space-y-4">
        {products.map((product, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-4"
          >
            <div>
              <h3 className="font-semibold">
                {product.name}
              </h3>

              <p className="text-sm text-slate-400">
                {product.orders} Orders
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold text-green-400">
                {product.revenue}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}