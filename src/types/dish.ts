export type MealCategory = 'breakfast' | 'lunch' | 'dinner';

export type AccentName = 'orange' | 'green';

/**
 * Figma masks every dish photo with a circle and offsets the bitmap inside it.
 * The offsets are scale invariant, so they are stored as percentages of the
 * plate diameter and re-used for the 100px orbit dishes and the 289px hub alike.
 */
export interface DishCrop {
  /** Image width as a % of the plate diameter. */
  width: number;
  /** Image height as a % of the plate diameter. */
  height: number;
  /** Image left offset as a % of the plate diameter. */
  x: number;
  /** Image top offset as a % of the plate diameter. */
  y: number;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  /** Whole dollars — the artboard shows "$32" / "$35". */
  price: number;
  accent: AccentName;
  image: string;
  alt: string;
  crop: DishCrop;
  meals: MealCategory[];
}

export interface MealTab {
  id: MealCategory;
  label: string;
}
