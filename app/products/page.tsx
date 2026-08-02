import { supabase } from "@/app/lib/supabase";

export default async function ProductsPage() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*")git push -u origin main
    
    .order("id");

  if (error) {
    return (
      <main className="p-10 text-white">
        <h1 className="text-2xl font-bold">Products</h1>
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </main>
    );
  }

  return (
    <main className="p-8 text-white">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold">Products</h1>
          <p className="text-gray-400">
            Manage all your Libya COD products
          </p>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold">
          + Add Product
        </button>
      </div>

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
            </tr>
          </thead>

          <tbody>
            {products?.map((product) => (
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}