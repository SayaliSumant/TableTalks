import type { Action, RestaurantReviewState } from "./RestaurantReview.types";

export const restaurantReviewReducer = (currentState: RestaurantReviewState, action: Action): RestaurantReviewState => {
    switch(action.type) {
        case "FOOD_RATED":
            return {...currentState, food: action.food};
        case "CLEANLINESS_RATED":
            return {...currentState, cleanliness: action.cleanliness};
        case "AMBIENCE_RATED":
            return {...currentState, ambience: action.ambience};
        case "SERVICE_RATED":
            return {...currentState, service: action.service};
        default:
            return {...currentState};
    }
}