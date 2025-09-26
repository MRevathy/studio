'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ChefHat, Sprout, Wand2, Lightbulb } from 'lucide-react';

import type { GenerateOriginalRecipeOutput } from '@/ai/flows/generate-original-recipe';
import { getRecipeAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  ingredient1: z.string().min(2, 'At least 2 characters').max(50),
  ingredient2: z.string().min(2, 'At least 2 characters').max(50),
  ingredient3: z.string().min(2, 'At least 2 characters').max(50),
  cuisine: z.string().min(1, 'Please select a cuisine'),
});

const cuisines = [
  'Peruvian', 'Filipino', 'Modern Nordic', 'Japanese', 'Italian', 
  'Mexican', 'Indian', 'Thai', 'French', 'Spanish', 'Chinese', 'Greek',
  'Vietnamese', 'Korean', 'Turkish', 'Lebanese', 'Moroccan'
];

export default function FlavourWeaverClient() {
  const [recipeOutput, setRecipeOutput] = useState<GenerateOriginalRecipeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredient1: '',
      ingredient2: '',
      ingredient3: '',
      cuisine: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecipeOutput(null);
    try {
      const result = await getRecipeAction(values);
      setRecipeOutput(result);
    } catch (e) {
      toast({
        title: 'An error occurred',
        description: 'Failed to generate recipe. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const RecipeSkeleton = () => (
    <div className="space-y-6 mt-8">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
              <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
    </div>
  );
  
  const renderRecipeText = (text: string) => {
    return text.split('\n').map((paragraph, index) => {
      if (!paragraph.trim()) return null;
      const isHeading = paragraph.trim().endsWith(':');
      return (
        <p key={index} className={isHeading ? 'font-bold mt-4 font-headline' : ''}>
          {paragraph}
        </p>
      );
    });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Sprout className="text-primary" />
            Start Your Creation
          </CardTitle>
          <CardDescription>Enter three ingredients and a cuisine to get a unique recipe.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="ingredient1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ingredient 1</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Lamb" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ingredient2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ingredient 2</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Rosemary" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ingredient3"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ingredient 3</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Feta" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="cuisine"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Global Cuisine Style</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a cuisine style" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {cuisines.map((cuisine) => (
                          <SelectItem key={cuisine} value={cuisine}>
                            {cuisine}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base">
                <Wand2 className="mr-2 h-5 w-5" />
                {isLoading ? 'Weaving Flavours...' : 'Generate Recipe'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && <RecipeSkeleton />}

      {recipeOutput && (
        <div className="space-y-6 mt-8 animate-in fade-in duration-500">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl flex items-center gap-3">
                <ChefHat size={32} className="text-primary" />
                {recipeOutput.recipeName}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose text-base leading-relaxed">
                {renderRecipeText(recipeOutput.recipe)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Lightbulb className="text-primary" />
                Creative Swaps
              </CardTitle>
              <CardDescription>Transform the dish's cultural identity with these substitutions.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside space-y-2 text-base">
                {recipeOutput.swapOutIngredients.map((swap, index) => (
                  <li key={index}>{swap}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
