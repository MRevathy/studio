'use server';

import {
  generateOriginalRecipe,
  type GenerateOriginalRecipeInput,
  type GenerateOriginalRecipeOutput,
} from '@/ai/flows/generate-original-recipe';
import { z } from 'zod';

const RecipeSchema = z.object({
  ingredient1: z.string().min(1, 'Please enter an ingredient.'),
  ingredient2: z.string().min(1, 'Please enter an ingredient.'),
  ingredient3: z.string().min(1, 'Please enter an ingredient.'),
  cuisine: z.string().min(1, 'Please select a cuisine.'),
});

export async function getRecipeAction(
  input: GenerateOriginalRecipeInput
): Promise<GenerateOriginalRecipeOutput> {
  const validatedInput = RecipeSchema.parse(input);
  try {
    const output = await generateOriginalRecipe(validatedInput);
    return output;
  } catch (error) {
    console.error('Error generating recipe:', error);
    throw new Error('Failed to generate recipe. Please try again later.');
  }
}
