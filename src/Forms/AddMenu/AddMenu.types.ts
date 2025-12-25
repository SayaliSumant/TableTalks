import z from "zod";

export const categorySchema = z.object({
    restaurant_id: z.string(),
    category: z.string,
});


export type CategorySchema = z.infer<typeof categorySchema>

export const dishSchema = z.object({
    menu_id: z.string(),
    name: z.string().trim().min(2, 'Minimum 2 characters'),
    price: z.coerce.number().min(1, 'Should be greater than 0')
});

export type DishSchema = z.infer<typeof dishSchema>

export interface CategoryResponse {
    menu_id: string;
    category: string;
}

export interface MenuState {
    categories: CategoryResponse[];
    dishes: DishSchema[];
    addCategory: boolean;
};

export type Action = {
    type: 'CATEGORIES_FETCHED',
    categories: CategoryResponse[]
} | {
    type: 'DISH_ADDED',
    dish: DishSchema
}