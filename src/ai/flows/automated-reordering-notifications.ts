'use server';

/**
 * @fileOverview A flow that generates automated notifications when stock levels for a product fall below the recommended reorder point.
 *
 * - generateReorderNotification - A function that generates a notification string for low stock.
 * - ReorderNotificationInput - The input type for the generateReorderNotification function.
 * - ReorderNotificationOutput - The return type for the generateReorderNotification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReorderNotificationInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  currentStockLevel: z.number().describe('The current stock level of the product.'),
  reorderPoint: z.number().describe('The recommended reorder point for the product.'),
  unitOfMeasurement: z.string().describe('The unit of measurement for the product (e.g., kg, units).'),
});
export type ReorderNotificationInput = z.infer<typeof ReorderNotificationInputSchema>;

const ReorderNotificationOutputSchema = z.object({
  notificationMessage: z.string().describe('The notification message to send to the staff.'),
});
export type ReorderNotificationOutput = z.infer<typeof ReorderNotificationOutputSchema>;

export async function generateReorderNotification(input: ReorderNotificationInput): Promise<ReorderNotificationOutput> {
  return reorderNotificationFlow(input);
}

const reorderNotificationPrompt = ai.definePrompt({
  name: 'reorderNotificationPrompt',
  input: {schema: ReorderNotificationInputSchema},
  output: {schema: ReorderNotificationOutputSchema},
  prompt: `You are an AI assistant that generates notifications for supermarket staff when a product's stock level falls below its reorder point.

  The notification should clearly state the product name, current stock level, reorder point, and unit of measurement.
  The notification should be concise and actionable, prompting the staff to replenish the stock.
  Make the tone friendly, and suitable for Indian supermarket staff.

  Product Name: {{{productName}}}
  Current Stock Level: {{{currentStockLevel}}} {{{unitOfMeasurement}}}
  Reorder Point: {{{reorderPoint}}} {{{unitOfMeasurement}}}

  Notification:
`,
});

const reorderNotificationFlow = ai.defineFlow(
  {
    name: 'reorderNotificationFlow',
    inputSchema: ReorderNotificationInputSchema,
    outputSchema: ReorderNotificationOutputSchema,
  },
  async input => {
    const {output} = await reorderNotificationPrompt(input);
    return {
      notificationMessage: output!.notificationMessage,
    };
  }
);
