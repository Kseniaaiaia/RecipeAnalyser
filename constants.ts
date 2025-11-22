import { Recipe } from './types';

export const MOCK_RECIPE: Recipe = {
  id: 'mock-123',
  title: 'Authentic Roman Spaghetti Carbonara',
  description: 'A silky, savory masterpiece that requires no cream—just eggs, cheese, cured pork, and black pepper. This traditional recipe brings the heart of Rome straight to your kitchen in under 30 minutes.',
  servings: 4,
  prepTime: '10 mins',
  cookTime: '15 mins',
  totalTime: '25 mins',
  author: 'Chef Marco',
  sourceUrl: 'https://www.youtube.com/watch?v=dummy',
  thumbnailUrl: 'https://picsum.photos/1200/800', // Placeholder, will be replaced dynamically if possible
  tags: ['Italian', 'Pasta', 'Quick Dinner', 'No Cream'],
  nutrition: {
    calories: '650 kcal',
    protein: '28g',
    carbs: '72g',
    fat: '35g'
  },
  ingredients: [
    { item: 'Spaghetti', amount: '400g', notes: 'Bronze-die cut preferred' },
    { item: 'Guanciale', amount: '200g', notes: 'Or thick-cut pancetta, cubed' },
    { item: 'Pecorino Romano', amount: '100g', notes: 'Freshly grated' },
    { item: 'Large Eggs', amount: '4', notes: 'Using yolks + 1 whole egg' },
    { item: 'Black Pepper', amount: '2 tsp', notes: 'Freshly cracked coarse' },
    { item: 'Pasta Water', amount: '1/2 cup', notes: 'Reserved from boiling' },
  ],
  instructions: [
    {
      order: 1,
      text: 'Bring a large pot of salted water to a boil. Add the spaghetti and cook until al dente.',
      duration: '10 mins'
    },
    {
      order: 2,
      text: 'While pasta cooks, cut the guanciale into thick lardons. Sauté in a large skillet over medium heat until the fat renders and the meat is crispy. Remove from heat but keep the fat in the pan.',
      duration: '8 mins'
    },
    {
      order: 3,
      text: 'In a mixing bowl, whisk together the egg yolks, one whole egg, most of the grated Pecorino Romano, and a generous amount of black pepper until a thick paste forms.',
    },
    {
      order: 4,
      text: 'Transfer the cooked pasta directly to the skillet with the guanciale fat. Toss to coat.',
    },
    {
      order: 5,
      text: 'Remove pan from heat entirely (Crucial step!). Pour the egg and cheese mixture over the pasta, adding a splash of reserved pasta water. Toss vigorously to create a creamy emulsion without scrambling the eggs.',
      duration: '2 mins'
    },
    {
      order: 6,
      text: 'Serve immediately topped with the remaining Pecorino and extra black pepper.',
    }
  ]
};

export const LOADING_MESSAGES = [
  "Heating up the skillet...",
  "Chopping the garlic...",
  "Watching the video for you...",
  "Taste testing pixels...",
  "Extracting secret ingredients...",
  "Plating your recipe..."
];