import type { Dish } from "../../components/Dish/Dish.types";
import type { Restaurant } from "../../components/Restaurant/Restaurant.types";
import type { Review } from "../../components/Review/Review.types";

export interface RestaurantPageState {
    currentRestaurant: Restaurant | null;
    allReviews: Review[];
    topDishes: Dish[];
    leastPopularDishes: Dish[];
}

export type Action = {
    type: 'RESTAURANT_DETAILS_FETCHED',
    currentRestaurant: Restaurant;
} | {
    type: 'REVIEWS_FETCHED',
    allReviews: Review[]
} | {
    type: 'TOP_5_DISHES_FETCHED',
    dishes: Dish[]
} | {
    type: 'LAST_5_DISHES_FETCHED',
    dishes: Dish[]
}