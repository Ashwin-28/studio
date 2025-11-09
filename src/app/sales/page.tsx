import { PosTerminal } from '@/components/sales/pos-terminal';

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-semibold">Sales Terminal</h1>
      <PosTerminal />
    </div>
  );
}
