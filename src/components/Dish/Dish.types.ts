export interface Dish {
    name: string;
    price: string;
    rating: number;
    number_of_reviews: number;
}

export interface DishProps extends Dish {}