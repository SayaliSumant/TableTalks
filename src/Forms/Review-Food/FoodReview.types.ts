import z from "zod";

export const schema = z.object({
    category_id: z.string(),
    dish_id: z.string(),
    quantity: z.coerce.number().min(1, 'Should be greater than 0'),
    message: z.string().trim().min(2, 'Atleast have 2 characters'),
});

export type FoodReviewSchema = z.infer<typeof schema>;

type Category = {
    menu_id: string,
    category: string,
}

type Dish = {
    id: string,
    name: string,
}

export interface FoodReviewState {
    categories: Category[];
    dishes ?: Dish[];
    rating ?: number;    
}

export interface Review {
    restaurant_id: string;
    menu_id: string;
    dish_id: string;
    quantity: number;
    message: string;
    rating: number;
}

export type Action = {
    type: 'CATEGORIES_FETCHED',
    categories: Category[]
} | {
    type: 'DISHES_FETCHED',
    dishes: Dish[]
} | {
    type: 'FOOD_RATED',
    rating: number
}