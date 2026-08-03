"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function AddProductModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [cost, setCost] = useState("");
  const [orders, setOrders] = useState("");
  const [status, setStatus] = useState("Testing");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.from("products").insert([
      {
        name,
        category,
        price: Number(price),
        cost: Number(cost),
        orders: Number(orders),
        status,
      },
    ]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    location.reload();
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-[#182235] w-[500px] rounded-xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-white">
          Add Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full p-3 rounded bg-[#202c43] text-white"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full p-3 rounded bg-[#202c43] text-white"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            className="w-full p-3 rounded bg-[#202c43] text-white"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            className="w-full p-3 rounded bg-[#202c43] text-white"
            placeholder="Cost"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />

          <input
            className="w-full p-3 rounded bg-[#202c43] text-white"
            placeholder="Orders"
            value={orders}
            onChange={(e) => setOrders(e.target.value)}
          />

          <select
            className="w-full p-3 rounded bg-[#202c43] text-white"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Testing</option>
            <option>Scaling</option>
            <option>Winning</option>
          </select>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-600 py-3 rounded-lg text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 py-3 rounded-lg text-white"
            >
              {loading ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}