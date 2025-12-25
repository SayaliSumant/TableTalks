import type { Action } from "../../Forms/Review-Resto/RestaurantReview.types";

export interface RatingProps {
    onNumberClick: React.ActionDispatch<[action: Action]>;
    ratingField: 'Food' | 'Service'| 'Ambience' | 'Cleanliness'
}