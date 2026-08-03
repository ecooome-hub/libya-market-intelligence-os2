"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";
import AddProductModal from "@/components/products/AddProductModal";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  cost: number;
  orders: number;
  status: string;
};

export default function ProductsClient({
  products,
}: {
  products: Product[];
}) {
  const [open, setOpen] = useState(false);

  async function deleteProduct(id: number) {
    const ok = confirm("Delete this product?");
    if (!ok) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    location.reload();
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

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
        >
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
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-t border-gray-700 hover:bg-[#1b2638]"
              >
                <td className="p-4">{product.name}</td>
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
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded">
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddProductModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </main>
  );
}