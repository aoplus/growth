'use server';

/**
 * @fileOverview A flow that uses AI to suggest ERPNext modules based on business challenges.
 *
 * - generateErpSuggestions - A function that generates ERP suggestions.
 * - GenerateErpSuggestionsInput - The input type for the generateErpSuggestions function.
 * - GenerateErpSuggestionsOutput - The return type for the generateErpSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateErpSuggestionsInputSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
  annualRevenue: z
    .string()
    .describe(
      'The annual revenue of the company (e.g., <₹50L, ₹50L-1Cr, ₹1-2Cr, ₹2-5Cr, ₹5-10Cr, ₹10Cr+)'
    ),
  biggestChallenge: z
    .string()
    .describe(
      'The biggest challenge the company is facing (e.g., Excel errors, can\'t track inventory, manual invoicing takes too long)'
    ),
  industry: z.string().describe('The industry of the company.'),
});
export type GenerateErpSuggestionsInput = z.infer<
  typeof GenerateErpSuggestionsInputSchema
>;

const GenerateErpSuggestionsOutputSchema = z.object({
  suggestedModules: z
    .string()
    .describe(
      'A list of ERPNext modules suggested for the company, tailored to their specific challenges and industry.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the module suggestions, explaining how each module addresses the company\'s challenges.'
    ),
});
export type GenerateErpSuggestionsOutput = z.infer<
  typeof GenerateErpSuggestionsOutputSchema
>;

export async function generateErpSuggestions(
  input: GenerateErpSuggestionsInput
): Promise<GenerateErpSuggestionsOutput> {
  return generateErpSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateErpSuggestionsPrompt',
  input: {schema: GenerateErpSuggestionsInputSchema},
  output: {schema: GenerateErpSuggestionsOutputSchema},
  prompt: `You are an expert ERP consultant specializing in ERPNext implementations for MSMEs.

  Based on the information provided about the company, suggest the most suitable ERPNext modules and explain your reasoning.

  Company Name: {{{companyName}}}
  Annual Revenue: {{{annualRevenue}}}
  Biggest Challenge: {{{biggestChallenge}}}
  Industry: {{{industry}}}

  Provide the suggested modules and reasoning in a clear and concise manner.
  `,
});

const generateErpSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateErpSuggestionsFlow',
    inputSchema: GenerateErpSuggestionsInputSchema,
    outputSchema: GenerateErpSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
