'use server';

/**
 * @fileOverview A stock level optimization AI agent.
 *
 * - optimizeStockLevels - A function that handles the stock level optimization process.
 * - OptimizeStockLevelsInput - The input type for the optimizeStockLevels function.
 * - OptimizeStockLevelsOutput - The return type for the optimizeStockLevels function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeStockLevelsInputSchema = z.object({
  productName: z.string().describe('The name of the product to optimize stock levels for.'),
  historicalSalesData: z.string().describe('Historical sales data for the product, including dates and quantities sold.'),
  weatherData: z.string().describe('Weather data for the region, including dates and temperature.'),
  localEvents: z.string().describe('Information about local events and festivals that may affect sales.'),
  currentStockLevel: z.number().describe('The current stock level of the product.'),
  unitPrice: z.number().describe('The unit price of the product in INR.'),
});
export type OptimizeStockLevelsInput = z.infer<typeof OptimizeStockLevelsInputSchema>;

const OptimizeStockLevelsOutputSchema = z.object({
  optimalStockLevel: z.number().describe('The suggested optimal stock level for the product.'),
  reorderPoint: z.number().describe('The suggested reorder point for the product.'),
  reasoning: z.string().describe('The AI’s reasoning for the suggested stock levels and reorder point.'),
  festivalAdjustments: z.string().describe('Any adjustments made to account for Indian festivals.'),
  weatherAdjustments: z.string().describe('Any adjustments made to account for weather patterns.'),
  localEventAdjustments: z.string().describe('Any adjustments made to account for local events.'),
});
export type OptimizeStockLevelsOutput = z.infer<typeof OptimizeStockLevelsOutputSchema>;

export async function optimizeStockLevels(input: OptimizeStockLevelsInput): Promise<OptimizeStockLevelsOutput> {
  return optimizeStockLevelsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeStockLevelsPrompt',
  input: {schema: OptimizeStockLevelsInputSchema},
  output: {schema: OptimizeStockLevelsOutputSchema},
  prompt: `You are an expert inventory manager specializing in optimizing stock levels for supermarkets in India.

You will analyze historical sales data, weather patterns, and local events to suggest optimal stock levels and reorder points for each product.
Consider Indian festivals, seasonal changes, and promotions to minimize waste and maximize profits.

Product Name: {{{productName}}}
Historical Sales Data: {{{historicalSalesData}}}
Weather Data: {{{weatherData}}}
Local Events: {{{localEvents}}}
Current Stock Level: {{{currentStockLevel}}}
Unit Price (INR): {{{unitPrice}}}

Reasoning:
Festival Adjustments:
Weather Adjustments:
Local Event Adjustments:
Optimal Stock Level:
Reorder Point: `,
});

const optimizeStockLevelsFlow = ai.defineFlow(
  {
    name: 'optimizeStockLevelsFlow',
    inputSchema: OptimizeStockLevelsInputSchema,
    outputSchema: OptimizeStockLevelsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
