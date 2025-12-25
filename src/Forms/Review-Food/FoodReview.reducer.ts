import type { Action, FoodReviewState } from "./FoodReview.types";

export const foodReviewReducer = (currentState: FoodReviewState, action: Action) => {
    switch(action.type) {
        case "CATEGORIES_FETCHED":
            return {...currentState, categories: action.categories};
        case "DISHES_FETCHED":
            return {...currentState, dishes: action.dishes};
        case "FOOD_RATED": 
            return {...currentState, rating: action.rating}
        default:
            return {...currentState};
    }
}
