import { config } from 'dotenv';
config();

import '@/ai/flows/generate-original-recipe.ts';
import '@/ai/flows/suggest-swap-out-ingredients.ts';