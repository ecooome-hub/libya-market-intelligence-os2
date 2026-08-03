type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  cost: number;
  orders: number;
  status: string;
};

type Props = {
  products: Product[];
};

export default function ProductsTable({ products }: Props) {
  return (
    <div className="bg-[#182235] rounded-xl overflow-hidden border border-gray-700">
      <table className="w-full">
        <thead className="bg-[#202c43]">
          <tr>
            <th className="text-left p-4">Product</th>
            <th className="text-left p-4">Category</th>
            <th className="text-left p-4">Price</th>
            <th className="text-left p-4">Cost</th>
            <th className="text-left p-4">Orders</th>
            <th className="text-left p-4">Status</th>
            <th className="text-left p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t border-gray-700 hover:bg-[#1b2638]"
            >
              <td className="p-4 font-semibold">{product.name}</td>
              <td className="p-4">{product.category}</td>
              <td className="p-4">{product.price} LYD</td>
              <td className="p-4">{product.cost} LYD</td>
              <td className="p-4">{product.orders}</td>

              <td className="p-4">
                <span className="bg-green-600 px-3 py-1 rounded-full text-sm">
                  {product.status}
                </span>
              </td>

              <td className="p-4">
                <div className="flex gap-2">
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded font-semibold">
                    Edit
                  </button>

                  <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded font-semibold">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}