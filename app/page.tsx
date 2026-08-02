import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

import StatsCards from "@/components/dashboard/StatsCards";
import SalesChart from "@/components/dashboard/SalesChart";
import TopProducts from "@/components/dashboard/TopProducts";
import RecentOrders from "@/components/dashboard/RecentOrders";
import AIInsights from "@/components/dashboard/AIInsights";

export default function HomePage() {
  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Header />
        <Topbar />

        <main className="flex-1 overflow-auto p-8">
          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Libya Market Intelligence OS
            </h1>

            <p className="mt-2 text-slate-400">
              Enterprise AI Operating System for Libya COD Dropshipping
            </p>
          </div>

          <StatsCards />

          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="col-span-2">
              <SalesChart />
            </div>

            <TopProducts />
          </div>

          <div className="grid grid-cols-3 gap-6 mt-8">
            <div className="col-span-2">
              <RecentOrders />
            </div>

            <AIInsights />
          </div>
        </main>
      </div>
    </div>
  );
}