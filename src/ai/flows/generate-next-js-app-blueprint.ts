'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating a foundational Next.js application blueprint
 * based on a natural language description, including initial file structure and content.
 *
 * - generateNextJsAppBlueprint - A function that generates the Next.js application blueprint.
 * - GenerateNextJsAppBlueprintInput - The input type for the generateNextJsAppBlueprint function.
 * - GenerateNextJsAppBlueprintOutput - The return type for the generateNextJsAppBlueprint function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NextJsFileSchema = z.object({
  path: z
    .string()
    .describe(
      'The relative path and filename of the file within the Next.js project (e.g., "pages/index.js", "components/Button.tsx").'
    ),
  content: z.string().describe('The complete code content of the file.'),
});

const GenerateNextJsAppBlueprintInputSchema = z.object({
  description: z
    .string()
    .describe(
      'A natural language description of the desired Next.js application.'
    ),
});
export type GenerateNextJsAppBlueprintInput = z.infer<
  typeof GenerateNextJsAppBlueprintInputSchema
>;

const GenerateNextJsAppBlueprintOutputSchema = z.object({
  files: z
    .array(NextJsFileSchema)
    .describe(
      'An array of files, each containing its path and content, forming the Next.js application blueprint.'
    ),
});
export type GenerateNextJsAppBlueprintOutput = z.infer<
  typeof GenerateNextJsAppBlueprintOutputSchema
>;

export async function generateNextJsAppBlueprint(
  input: GenerateNextJsAppBlueprintInput
): Promise<GenerateNextJsAppBlueprintOutput> {
  return generateNextJsAppBlueprintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateNextJsAppBlueprintPrompt',
  input: { schema: GenerateNextJsAppBlueprintInputSchema },
  output: { schema: GenerateNextJsAppBlueprintOutputSchema },
  prompt: `You are an expert Next.js application architect. Your task is to generate a foundational Next.js application blueprint based on a user's natural language description.

The blueprint should include common Next.js project files such as:
- pages/index.js (or .tsx) for the main page
- pages/_app.js (or .tsx) for global app setup
- public/ (for static assets, e.g., a favicon.ico or logo.svg)
- components/ (for shared UI components, e.g., a simple Button.js/tsx, Header.js/tsx)
- styles/globals.css (for global styles)
- next.config.js (basic configuration)
- package.json (with essential Next.js dependencies like react, react-dom, next)

For each file, provide its full relative path and its complete code content. Ensure that the code is valid and complete for each file. Use best practices for Next.js development (e.g., functional components, proper imports).

User's description of the desired Next.js application:
{{{description}}}`,
});

const generateNextJsAppBlueprintFlow = ai.defineFlow(
  {
    name: 'generateNextJsAppBlueprintFlow',
    inputSchema: GenerateNextJsAppBlueprintInputSchema,
    outputSchema: GenerateNextJsAppBlueprintOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
