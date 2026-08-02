export default function RecentOrders() {
  const orders = [
    {
      customer: "Ahmed Ali",
      product: "Electric Shaver",
      city: "Tripoli",
      price: "199 LYD",
      status: "Confirmed",
    },
    {
      customer: "Mohamed Salem",
      product: "Car Air Mattress",
      city: "Misrata",
      price: "249 LYD",
      status: "Pending",
    },
    {
      customer: "Omar Hassan",
      product: "Lint Remover",
      city: "Benghazi",
      price: "129 LYD",
      status: "Delivered",
    },
    {
      customer: "Yousef Ali",
      product: "Mini Blender",
      city: "Zawiya",
      price: "179 LYD",
      status: "Confirmed",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-bold text-white">
        Recent Orders
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        Latest customer orders
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-3 text-left">Customer</th>
              <th className="py-3 text-left">Product</th>
              <th className="py-3 text-left">City</th>
              <th className="py-3 text-left">Price</th>
              <th className="py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className="border-b border-slate-800"
              >
                <td className="py-4">{order.customer}</td>
                <td>{order.product}</td>
                <td>{order.city}</td>
                <td>{order.price}</td>

                <td>
                  <span className="rounded-full bg-green-500/20 px-3 py-1 text-green-400">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}