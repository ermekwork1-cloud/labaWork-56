import meatImage from "./assets/photo_2026-05-06_17-00-53.jpg";
import cheeseImage from "./assets/photo_2026-05-06_17-01-25.jpg";
import saladImage from "./assets/photo_2026-05-06_17-01-31.jpg";
import baconImage from "./assets/photo_2026-05-06_17-01-35.jpg";
import type {IngredientsProps} from "./Types";

export const ingredientsForBurger: IngredientsProps[] = [
    {name: 'Meat', price: 80, image: meatImage, id: crypto.randomUUID()},
    {name: 'Cheese', price: 50, image: cheeseImage, id: crypto.randomUUID()},
    {name: 'Salad', price: 10, image: saladImage, id: crypto.randomUUID()},
    {name: 'bacon', price: 60, image: baconImage, id: crypto.randomUUID()}
]