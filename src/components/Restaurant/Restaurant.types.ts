import type { Menu } from "../Menu/Menu.types";
import type { Review } from "../Review/Review.types";

export interface Restaurant {
    id: string;
    name: string;
    contact_no: string;
    image_url: string;
    location: string;
    rating: number;
    dish_reviews: Review[];
    restaurant_reviews: string[];
    menu: Menu[];
    revenue: number;
}

export interface RestaurantProps extends Restaurant {}