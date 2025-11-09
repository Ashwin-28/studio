import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { recentSales } from '@/lib/data';

export function RecentSales() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sales</CardTitle>
        <CardDescription>You made {recentSales.length} sales this month.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentSales.map((sale) => (
          <div key={sale.id} className="flex items-center">
            <Avatar className="h-9 w-9">
              <Image
                src={sale.avatar.imageUrl}
                alt={sale.name}
                width={36}
                height={36}
                data-ai-hint={sale.avatar.imageHint}
              />
              <AvatarFallback>
                {sale.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <div className="ml-4 space-y-1">
              <p className="text-sm font-medium leading-none">{sale.name}</p>
              <p className="text-sm text-muted-foreground">{sale.email}</p>
            </div>
            <div className="ml-auto font-medium font-headline">
              +₹{sale.amount.toLocaleString('en-IN')}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
