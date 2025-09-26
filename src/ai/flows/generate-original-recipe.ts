'use server';

/**
 * @fileOverview A recipe generation AI agent.
 *
 * - generateOriginalRecipe - A function that handles the recipe generation process.
 * - GenerateOriginalRecipeInput - The input type for the generateOriginalRecipe function.
 * - GenerateOriginalRecipeOutput - The return type for the generateOriginalRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOriginalRecipeInputSchema = z.object({
  ingredient1: z.string().describe('The first ingredient.'),
  ingredient2: z.string().describe('The second ingredient.'),
  ingredient3: z.string().describe('The third ingredient.'),
  cuisine: z.string().describe('The desired cuisine style.'),
});
export type GenerateOriginalRecipeInput = z.infer<
  typeof GenerateOriginalRecipeInputSchema
>;

const GenerateOriginalRecipeOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  recipe: z.string().describe('The generated recipe instructions.'),
  swapOutIngredients: z
    .array(z.string())
    .describe(
      'Three alternative swap-out ingredients that would transform the dish into a related but different cuisine.'
    ),
});
export type GenerateOriginalRecipeOutput = z.infer<
  typeof GenerateOriginalRecipeOutputSchema
>;

export async function generateOriginalRecipe(
  input: GenerateOriginalRecipeInput
): Promise<GenerateOriginalRecipeOutput> {
  return generateOriginalRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOriginalRecipePrompt',
  input: {schema: GenerateOriginalRecipeInputSchema},
  output: {schema: GenerateOriginalRecipeOutputSchema},
  prompt: `You are a world-class chef, skilled in creating innovative and authentic recipes that fuse different cuisine styles.

  I will provide you with three ingredients and a desired cuisine. You must generate a unique recipe that incorporates the given ingredients authentically into the chosen cuisine style. Also, suggest three alternative 'Swap-Out' ingredients that would transform the dish into a related but different cuisine.

  Ingredients: {{{ingredient1}}}, {{{ingredient2}}}, {{{ingredient3}}}
  Cuisine: {{{cuisine}}}

  Your response should include:
  1.  recipeName: The name of the generated recipe.
  2.  recipe: The generated recipe instructions, including ingredient quantities and cooking steps.
  3.  swapOutIngredients: A list of three ingredients that, if swapped into the recipe, would transform it into a related but different cuisine.

  Ensure the recipe is creative, original, and makes good use of all three ingredients within the specified cuisine.
  `,
});

const generateOriginalRecipeFlow = ai.defineFlow(
  {
    name: 'generateOriginalRecipeFlow',
    inputSchema: GenerateOriginalRecipeInputSchema,
    outputSchema: GenerateOriginalRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
