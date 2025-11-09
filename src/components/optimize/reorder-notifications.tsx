"use client";

import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { generateReorderNotification } from '@/ai/flows/automated-reordering-notifications';
import { products } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BellRing, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';

type Notification = {
  productId: string;
  productName: string;
  message: string;
};

export function ReorderNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchNotifications() {
      setIsLoading(true);
      const lowStockProducts = products.filter(
        (p) => p.status === 'Low Stock' || p.status === 'Out of Stock'
      );
      const generatedNotifications: Notification[] = [];

      for (const product of lowStockProducts) {
        try {
          // Setting a mock reorder point for demonstration
          const reorderPoint = product.category === 'Fruits & Vegetables' ? 20 : 50;
          if (product.quantity < reorderPoint) {
            const result = await generateReorderNotification({
              productName: product.name,
              currentStockLevel: product.quantity,
              reorderPoint: reorderPoint,
              unitOfMeasurement: 'units',
            });
            generatedNotifications.push({
              productId: product.id,
              productName: product.name,
              message: result.notificationMessage,
            });
          }
        } catch (error) {
          console.error(`Failed to generate notification for ${product.name}`, error);
        }
      }
      setNotifications(generatedNotifications);
      setIsLoading(false);
    }

    fetchNotifications();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reorder Notifications</CardTitle>
        <CardDescription>
          AI-generated alerts for items that need restocking.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">
              Checking stock levels...
            </p>
          </div>
        )}
        {!isLoading && notifications.length === 0 && (
          <div className="text-center text-muted-foreground p-8">
            All stock levels are optimal. No notifications at the moment.
          </div>
        )}
        {!isLoading && notifications.length > 0 && (
          <div className="space-y-4">
            {notifications.map((notif) => (
              <Alert key={notif.productId}>
                <BellRing className="h-4 w-4" />
                <AlertTitle>{notif.productName}</AlertTitle>
                <AlertDescription>
                    <div className="flex justify-between items-center">
                        <p>{notif.message}</p>
                        <Button size="sm" variant="secondary">Order Now</Button>
                    </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
