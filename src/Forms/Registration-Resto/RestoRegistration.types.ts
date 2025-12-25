import z from "zod";
import type { Restaurant } from "../../components/Restaurant/Restaurant.types";

export const schema = z.object({
    name: z.string().trim().min(2, 'Atleast have 2 characters'),
    location: z.string().trim().min(2, 'Atleast have 2 characters'),
    contact_no: z.string().min(10, 'Must have 10 digits').max(10, 'Should not exceed 10 digits'),
    image: z.any()
});

export type RestoRegSchema = z.infer<typeof schema>;

export interface RegisterRestaurantResponse {
    restaurant_id: string;
}

export interface RestaurantState {
    restaurant?: Restaurant;
}

export type Action = {
    type: 'RESTAURANT_FETCHED',
    restaurant: Restaurant;
}