import type { Action, RestaurantState } from "./RestoRegistration.types";

export const restaurantReducer = (currentState: RestaurantState, action:Action):RestaurantState => {
    switch(action.type) {
        case "RESTAURANT_FETCHED":
            return {...currentState, restaurant: action.restaurant};
        default:
            return {...currentState};
    }
}