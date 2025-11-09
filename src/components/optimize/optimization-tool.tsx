"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { products } from '@/lib/data';
import { optimizeStockLevels, type OptimizeStockLevelsOutput } from '@/ai/flows/stock-level-optimization';
import { Wand2, Loader2, Lightbulb, Bot, BarChart } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  productId: z.string().min(1, 'Please select a product.'),
});

// Mock data for the AI call
const MOCK_DATA = {
  historicalSalesData: `Last 3 months sales for Tomatoes: Jan: 250kg, Feb: 220kg, Mar: 280kg. Demand spikes on weekends.`,
  weatherData: `Upcoming week forecast: Hot and sunny, average 35°C. Chance of late evening showers.`,
  localEvents: `Major temple festival next weekend, expecting increased footfall in the area.`,
};

export function OptimizationTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizeStockLevelsOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    const selectedProduct = products.find(p => p.id === values.productId);
    if (!selectedProduct) {
        setIsLoading(false);
        return;
    }

    try {
        const response = await optimizeStockLevels({
            productName: selectedProduct.name,
            currentStockLevel: selectedProduct.quantity,
            unitPrice: selectedProduct.price,
            ...MOCK_DATA,
        });
        setResult(response);
    } catch (error) {
        console.error("Error optimizing stock levels:", error);
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Optimization Tool</CardTitle>
          <CardDescription>
            Select a product to get AI-powered stock recommendations.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="productId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a product to optimize" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Optimize Now
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>
            Results from the optimization analysis will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {isLoading && (
                 <div className="space-y-4">
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-8 w-1/2 mt-4" />
                    <Skeleton className="h-4 w-full" />
                 </div>
            )}
            {!isLoading && !result && (
                <div className="text-center text-muted-foreground p-8">
                    <Lightbulb className="mx-auto h-12 w-12" />
                    <p className="mt-4">Your optimization results will be shown here.</p>
                </div>
            )}
            {result && (
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <div className="flex-1 p-4 bg-card-foreground/5 rounded-lg">
                            <p className="text-sm text-muted-foreground">Optimal Stock Level</p>
                            <p className="text-2xl font-bold font-headline">{result.optimalStockLevel}</p>
                        </div>
                        <div className="flex-1 p-4 bg-card-foreground/5 rounded-lg">
                            <p className="text-sm text-muted-foreground">Reorder Point</p>
                            <p className="text-2xl font-bold font-headline">{result.reorderPoint}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold flex items-center gap-2"><Bot className="h-5 w-5 text-primary" /> AI Reasoning</h4>
                            <p className="text-sm text-muted-foreground pl-7">{result.reasoning}</p>
                        </div>
                         <div>
                            <h4 className="font-semibold flex items-center gap-2"><BarChart className="h-5 w-5 text-primary" /> Adjustments</h4>
                            <ul className="text-sm text-muted-foreground list-disc pl-12 space-y-1 mt-2">
                                {result.festivalAdjustments && <li><strong>Festivals:</strong> {result.festivalAdjustments}</li>}
                                {result.weatherAdjustments && <li><strong>Weather:</strong> {result.weatherAdjustments}</li>}
                                {result.localEventAdjustments && <li><strong>Local Events:</strong> {result.localEventAdjustments}</li>}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
