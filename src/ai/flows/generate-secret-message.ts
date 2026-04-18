'use server';
/**
 * @fileOverview A Genkit flow to assist the 'Prof' in composing engaging and exclusive messages or titles for new content entries.
 *
 * - generateSecretMessage - A function that generates a secret message or title.
 * - GenerateSecretMessageInput - The input type for the generateSecretMessage function.
 * - GenerateSecretMessageOutput - The return type for the generateSecretMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSecretMessageInputSchema = z.object({
  contentTheme: z
    .string()
    .describe('The theme or topic of the new content entry.'),
  existingContentExamples: z
    .array(z.string())
    .optional()
    .describe(
      'Optional examples of Prof\'s existing messages or titles to guide the style.'
    ),
});
export type GenerateSecretMessageInput = z.infer<
  typeof GenerateSecretMessageInputSchema
>;

const GenerateSecretMessageOutputSchema = z.object({
  messageOrTitle: z
    .string()
    .describe('The generated engaging and exclusive message or title.'),
});
export type GenerateSecretMessageOutput = z.infer<
  typeof GenerateSecretMessageOutputSchema
>;

export async function generateSecretMessage(
  input: GenerateSecretMessageInput
): Promise<GenerateSecretMessageOutput> {
  return generateSecretMessageFlow(input);
}

const secretMessagePrompt = ai.definePrompt({
  name: 'secretMessagePrompt',
  input: {schema: GenerateSecretMessageInputSchema},
  output: {schema: GenerateSecretMessageOutputSchema},
  prompt: `You are a creative assistant for "Prof", who runs a "Cantinho secreto da Prof" (Prof's Secret Corner). Your goal is to help Prof compose engaging and exclusive messages or titles for her new content entries.

The theme for the new content entry is: {{{contentTheme}}}

{{#if existingContentExamples}}
Here are some examples of Prof's existing content messages/titles to give you an idea of her style and tone. Please try to maintain a similar engaging and exclusive feel:
{{#each existingContentExamples}}
- {{{this}}}
{{/each}}
{{/if}}

Please generate a single, compelling message or title for the new content entry that evokes curiosity and a sense of exclusivity, fitting the "secret corner" theme.
Do not include any conversational text, just the message or title.`,
});

const generateSecretMessageFlow = ai.defineFlow(
  {
    name: 'generateSecretMessageFlow',
    inputSchema: GenerateSecretMessageInputSchema,
    outputSchema: GenerateSecretMessageOutputSchema,
  },
  async (input) => {
    const {output} = await secretMessagePrompt(input);
    return output!;
  }
);
