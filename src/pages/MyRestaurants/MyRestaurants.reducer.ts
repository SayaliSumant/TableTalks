import type { Action, RestaurantState } from "./MyRestaurants.types";

export const restaurantReducer = (currentState: RestaurantState, action: Action):RestaurantState => {
    switch(action.type) {
        case "RESTAURANTS_FETCHED":
            return {...currentState, restaurants: action.restaurants};
        case "ON_DELETE_RESTAURANT":
            return {...currentState, showDeleteModal: true, selectedRestaurantID: action.restaurantID};
        case "CLOSE_DELETE_MODAL":
            return {...currentState, showDeleteModal: false};
        default:
            return {...currentState};
    }
}