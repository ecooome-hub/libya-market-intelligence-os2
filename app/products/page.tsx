import { supabase } from "@/app/lib/supabase";
import ProductsClient from "./ProductsClient";

export default async function ProductsPage() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("id");

  if (error) {
    return (
      <main className="p-10 text-white">
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </main>
    );
  }

  return <ProductsClient products={products ?? []} />;
}