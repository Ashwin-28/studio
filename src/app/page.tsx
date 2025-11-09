import { OverviewCards } from '@/components/dashboard/overview-cards';
import { RecentSales } from '@/components/dashboard/recent-sales';
import { SalesChart } from '@/components/dashboard/sales-chart';
import { Card, CardContent } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-headline font-semibold">Dashboard</h1>
      <OverviewCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardContent className="p-4">
            <SalesChart />
          </CardContent>
        </Card>
        <div className="lg:col-span-2">
          <RecentSales />
        </div>
      </div>
    </div>
  );
}
