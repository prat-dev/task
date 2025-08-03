import { BarChartCard, LineChartCard, PieChartCard } from "@/components/dashboard/charts";
import { DataTable } from "@/components/dashboard/data-table";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { kpiData, campaignData } from "@/lib/data";
import { Activity, ArrowUpRight, DollarSign, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
        <h1 className="text-2xl font-bold">ADmyBRAND Insights</h1>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <KpiCard {...kpiData.revenue} icon={DollarSign} />
          <KpiCard {...kpiData.users} icon={Users} />
          <KpiCard {...kpiData.conversions} icon={Activity} />
          <KpiCard {...kpiData.growth} icon={ArrowUpRight} />
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <LineChartCard />
          </div>
          <div className="xl:col-span-1">
            <PieChartCard />
          </div>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <div className="xl:col-span-2">
                <DataTable data={campaignData} />
            </div>
            <div className="xl:col-span-1">
                <BarChartCard />
            </div>
        </div>
      </main>
    </div>
  );
}
