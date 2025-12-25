import type { RestaurantProps } from "../Restaurant/Restaurant.types";
import type { ReviewProps } from "../Review/Review.types";

export interface RestaurantListState {
    mainRestaurants: RestaurantProps[];
    currentRestaurants: RestaurantProps[];
    reviews: ReviewProps[];
    currentIndex: number;
    listLength: number;
}

export interface RestaurantListProps {
    restaurants?: RestaurantProps[];
}

export type Action = {
    type: 'RESTAURANT_LIST_FETCHED',
    restaurants: RestaurantProps[]
} | {
    type: 'RESTAURANT_SEARCHED',
    restaurantName: string
} | {
    type: 'SET_RESTAURANTS',
} | {
    type: 'SET_CURRENT_INDEX',
    currentIndex: number
} | {
    type: 'REVIEWS_FETCHED',
    reviews: ReviewProps[]
} | {
    type: 'PAGINATION_SET',
    length: number;
}