import type { Dish, MealCategory, MealTab } from '../types/dish';
import dish01 from '../assets/dishes/dish-01.webp';
import dish02 from '../assets/dishes/dish-02.webp';
import dish03 from '../assets/dishes/dish-03.webp';
import dish04 from '../assets/dishes/dish-04.webp';
import dish05 from '../assets/dishes/dish-05.webp';

/**
 * The artboard ships five plate photographs and copy for two of them
 * ("Green Goddess Chicken Salad" / "Asian Cucumber Salad"). Crop values are the
 * Figma image offsets normalised against the plate diameter.
 */
export const DISHES: Dish[] = [
  {
    id: 'green-goddess-chicken-salad',
    name: 'Green Goddess Chicken Salad',
    description:
      'It is a non vegetarian salad which consists of the green goddess dressing mixed with chicken, peppers, olives and celery.',
    price: 32,
    accent: 'orange',
    image: dish01,
    alt: 'Grilled fillet over a bed of mixed leaves, tomatoes and red onion',
    crop: { width: 118, height: 116, x: -14, y: -3 },
    meals: ['breakfast', 'lunch'],
  },
  {
    id: 'asian-cucumber-salad',
    name: 'Asian Cucumber Salad',
    description:
      'Asian Cucumber Salad Recipe made with crunchy cucumber, onion, rice wine vinegar, and a few secret ingredients!',
    price: 35,
    accent: 'green',
    image: dish02,
    alt: 'Ribboned cucumber, mango and prawn salad with lime and chilli',
    crop: { width: 119.86, height: 171.32, x: -10.64, y: -40.22 },
    meals: ['lunch', 'dinner'],
  },
  {
    id: 'herb-ricotta-ravioli',
    name: 'Herb Ricotta Ravioli',
    description:
      'Hand folded ravioli tossed through a bright herb and olive oil dressing, finished with whipped ricotta and cracked pepper.',
    price: 28,
    accent: 'orange',
    image: dish03,
    alt: 'Plate of ravioli with herb dressing, ricotta and fresh oregano',
    crop: { width: 174.03, height: 158.01, x: -36.49, y: -28.49 },
    meals: ['dinner'],
  },
  {
    id: 'citrus-radish-salad',
    name: 'Citrus Radish Salad',
    description:
      'Watermelon radish, blood orange and watercress dressed with a light citrus vinaigrette and toasted lemon zest.',
    price: 26,
    accent: 'green',
    image: dish04,
    alt: 'Watermelon radish, citrus segments and watercress on a white plate',
    crop: { width: 219.59, height: 222.22, x: -69.07, y: -48.48 },
    meals: ['breakfast', 'lunch', 'dinner'],
  },
  {
    id: 'sweet-potato-lentil-bowl',
    name: 'Sweet Potato Lentil Bowl',
    description:
      'Roasted sweet potato, avocado and warm lentils over garden leaves, scattered with pomegranate and red onion.',
    price: 30,
    accent: 'orange',
    image: dish05,
    alt: 'Bowl of roasted sweet potato, lentils, avocado and pomegranate seeds',
    crop: { width: 272.16, height: 176.77, x: -85.57, y: -35.35 },
    meals: ['breakfast', 'dinner'],
  },
];

export const MEAL_TABS: MealTab[] = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'dinner', label: 'Dinner' },
];

export const DEFAULT_MEAL: MealCategory = 'breakfast';

export function getDishesByMeal(meal: MealCategory): Dish[] {
  return DISHES.filter((dish) => dish.meals.includes(meal));
}
