export interface Ingredient {
  item: string;
  amount: string;
  notes?: string;
}

export interface InstructionStep {
  order: number;
  text: string;
  duration?: string;
}

export interface Nutrition {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  servings: number;
  prepTime: string;
  cookTime: string;
  totalTime: string;
  author: string;
  sourceUrl: string;
  thumbnailUrl: string;
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  nutrition: Nutrition;
  tags: string[];
}

export type AppView = 'input' | 'loading' | 'result';