import type { Action, RestaurantPageState } from "./RestaurantPage.types";

export const restaurantReducer = (currentState: RestaurantPageState, action:Action):RestaurantPageState => {
    switch(action.type) {
        case "RESTAURANT_DETAILS_FETCHED":
            return {...currentState, currentRestaurant: action.currentRestaurant};
        case "REVIEWS_FETCHED":
            return {...currentState, allReviews: action.allReviews};
        case "TOP_5_DISHES_FETCHED":
            return {...currentState, topDishes: action.dishes};
        case "LAST_5_DISHES_FETCHED":
            return {...currentState, leastPopularDishes: action.dishes}
        default:
            return {...currentState};
    }
}