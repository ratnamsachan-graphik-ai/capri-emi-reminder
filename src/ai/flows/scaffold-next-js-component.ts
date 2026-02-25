'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating Next.js components or code snippets
 * based on natural language descriptions.
 *
 * - scaffoldNextJsComponent - A function that generates a Next.js component or code snippet.
 * - ScaffoldNextJsComponentInput - The input type for the scaffoldNextJsComponent function.
 * - ScaffoldNextJsComponentOutput - The return type for the scaffoldNextJsComponent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScaffoldNextJsComponentInputSchema = z.object({
  description: z
    .string()
    .describe(
      'A natural language description of the Next.js component or code snippet to generate. This can include details about its functionality, props, styling, or type of snippet (e.g., a component, a hook, an API route).'
    )
});
export type ScaffoldNextJsComponentInput = z.infer<
  typeof ScaffoldNextJsComponentInputSchema
>;

const ScaffoldNextJsComponentOutputSchema = z.object({
  generatedCode: z
    .string()
    .describe(
      'The generated Next.js component code or code snippet as a string, ready to be written to a file. Do not include any explanatory text or markdown formatting (e.g., ```typescript). Provide only the raw code.'
    )
});
export type ScaffoldNextJsComponentOutput = z.infer<
  typeof ScaffoldNextJsComponentOutputSchema
>;

export async function scaffoldNextJsComponent(
  input: ScaffoldNextJsComponentInput
): Promise<ScaffoldNextJsComponentOutput> {
  return scaffoldNextJsComponentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scaffoldNextJsComponentPrompt',
  input: {schema: ScaffoldNextJsComponentInputSchema},
  output: {schema: ScaffoldNextJsComponentOutputSchema},
  prompt: `You are an expert Next.js and React developer. Your task is to generate clean, functional, and idiomatic Next.js code based on the user's description.

If the user asks for a component, generate a functional React component using TypeScript, including necessary imports (e.g., 'react', 'next/image', 'next/link', etc.), props types, and a default export. Use modern React best practices.
If the user asks for a hook, generate a custom React hook.
If the user asks for an API route, generate a Next.js API route handler.
If the user asks for a utility function or any other code snippet, provide only the code for that snippet.

Do NOT include any extra conversational text, explanations, or markdown formatting (like triple backticks for code blocks). Provide ONLY the raw code content that can be directly saved into a .tsx, .ts, or .js file.

Description: {{{description}}}`
});

const scaffoldNextJsComponentFlow = ai.defineFlow(
  {
    name: 'scaffoldNextJsComponentFlow',
    inputSchema: ScaffoldNextJsComponentInputSchema,
    outputSchema: ScaffoldNextJsComponentOutputSchema
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate Next.js component/snippet.');
    }
    return output;
  }
);
