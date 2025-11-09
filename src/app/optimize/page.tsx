import { OptimizationTool } from '@/components/optimize/optimization-tool';
import { ReorderNotifications } from '@/components/optimize/reorder-notifications';
import { Separator } from '@/components/ui/separator';

export default function OptimizePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-semibold">
          Stock Optimization
        </h1>
        <p className="text-muted-foreground">
          AI-powered suggestions to optimize your inventory.
        </p>
      </div>
      <ReorderNotifications />
      <Separator />
      <OptimizationTool />
    </div>
  );
}
