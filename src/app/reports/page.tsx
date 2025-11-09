import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { DataTable } from '@/components/inventory/data-table';
import { columns } from '@/components/inventory/columns';
import { products } from '@/lib/data';
import { SalesChart } from '@/components/dashboard/sales-chart';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-semibold">Reports</h1>
      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="gst">GST</TabsTrigger>
        </TabsList>
        <TabsContent value="sales">
          <Card>
            <CardHeader>
              <CardTitle>Sales Report</CardTitle>
              <CardDescription>
                An overview of your sales performance.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SalesChart />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Report</CardTitle>
              <CardDescription>
                Detailed view of your product stock levels.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable columns={columns} data={products} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="gst">
          <Card>
            <CardHeader>
              <CardTitle>GST Report</CardTitle>
              <CardDescription>
                Summary of GST collected for filing purposes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-8 border rounded-lg">
                <p className="text-lg font-medium">GST Filing Details</p>
                <p className="text-muted-foreground">
                  Feature coming soon. This report will help you file your GST returns
                  easily.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
