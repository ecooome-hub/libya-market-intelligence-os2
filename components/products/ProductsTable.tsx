export default function ProductsTable() {
  const products = [
    {
      id: 1,
      name: "Electric Shaver",
      category: "Beauty",
      price: "199 LYD",
      cost: "72 LYD",
      orders: 324,
      status: "Winning",
    },
    {
      id: 2,
      name: "Car Air Mattress",
      category: "Car",
      price: "249 LYD",
      cost: "108 LYD",
      orders: 201,
      status: "Scaling",
    },
    {
      id: 3,
      name: "Lint Remover",
      category: "Home",
      price: "129 LYD",
      cost: "38 LYD",
      orders: 167,
      status: "Testing",
    },
    {
      id: 4,
      name: "Mini Blender",
      category: "Kitchen",
      price: "179 LYD",
      cost: "67 LYD",
      orders: 119,
      status: "Winning",
    },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-800 text-slate-300">
          <tr>
            <th className="text-left p-4">Product</th>
            <th className="text-left p-4">Category</th>
            <th className="text-left p-4">Price</th>
            <th className="text-left p-4">Cost</th>
            <th className="text-left p-4">Orders</th>
            <th className="text-left p-4">Status</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t border-slate-800 hover:bg-slate-800/40"
            >
              <td className="p-4 font-semibold">{product.name}</td>
              <td className="p-4">{product.category}</td>
              <td className="p-4">{product.price}</td>
              <td className="p-4">{product.cost}</td>
              <td className="p-4">{product.orders}</td>
              <td className="p-4">
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
                  {product.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}