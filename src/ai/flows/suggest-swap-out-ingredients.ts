'use server';

/**
 * @fileOverview Suggests ingredient swaps to transform a recipe into a different cuisine.
 *
 * - suggestSwapOutIngredients - A function that suggests ingredient swaps.
 * - SuggestSwapOutIngredientsInput - The input type for the suggestSwapOutIngredients function.
 * - SuggestSwapOutIngredientsOutput - The return type for the suggestSwapOutIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSwapOutIngredientsInputSchema = z.object({
  recipe: z.string().describe('The recipe to suggest ingredient swaps for.'),
  originalCuisine: z.string().describe('The original cuisine of the recipe.'),
});
export type SuggestSwapOutIngredientsInput = z.infer<
  typeof SuggestSwapOutIngredientsInputSchema
>;

const SuggestSwapOutIngredientsOutputSchema = z.object({
  swapOutSuggestions: z
    .array(z.string())
    .describe(
      'Three alternative ingredient swaps that would transform the dish into a related but different cuisine.'
    ),
});
export type SuggestSwapOutIngredientsOutput = z.infer<
  typeof SuggestSwapOutIngredientsOutputSchema
>;

export async function suggestSwapOutIngredients(
  input: SuggestSwapOutIngredientsInput
): Promise<SuggestSwapOutIngredientsOutput> {
  return suggestSwapOutIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSwapOutIngredientsPrompt',
  input: {schema: SuggestSwapOutIngredientsInputSchema},
  output: {schema: SuggestSwapOutIngredientsOutputSchema},
  prompt: `Given the following recipe from {{{originalCuisine}}} cuisine:"""\n{{{recipe}}\n""", suggest three ingredient swaps that would transform the dish into a related but different cuisine. Return only ingredient swaps, nothing else. The suggested swaps should transform it into another single cuisine. Do not include the original ingredients, only the replacement ingredient.

Format each swap as a string.

Return the swaps in the format of a JSON array.

For example:

["Swap ingredientA for ingredientB", "Swap ingredientC for ingredientD", "Swap ingredientE for ingredientF"]`,
});

const suggestSwapOutIngredientsFlow = ai.defineFlow(
  {
    name: 'suggestSwapOutIngredientsFlow',
    inputSchema: SuggestSwapOutIngredientsInputSchema,
    outputSchema: SuggestSwapOutIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
