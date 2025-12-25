import type { RestaurantProps } from "../Restaurant/Restaurant.types";
import type { Action, RestaurantListState } from "./RestaurantList.types";

export const restaurantsReducer = (currentState: RestaurantListState, action:Action):RestaurantListState => {
    switch(action.type) {
        case "RESTAURANT_LIST_FETCHED":
            return {...currentState, mainRestaurants: action.restaurants, currentRestaurants: action.restaurants};
        case "SET_CURRENT_INDEX":
            return {...currentState, currentIndex: action.currentIndex};
        case "PAGINATION_SET":
            return {...currentState, listLength: action.length};
        case "SET_RESTAURANTS":
            const {currentIndex, listLength, mainRestaurants} = currentState;
            const newRestaurants:RestaurantProps[] = [];
            console.log(newRestaurants);
            if(currentIndex < mainRestaurants.length) {
                for(let i = currentIndex; i < currentIndex+listLength; i++) {
                    newRestaurants.push(mainRestaurants[i]);
                }
                console.log(newRestaurants);
                return {...currentState, currentRestaurants: newRestaurants, currentIndex: currentIndex+listLength};
            } else {
                return {...currentState};
            }
        case "RESTAURANT_SEARCHED":
            const filteredRestaurants = currentState.mainRestaurants.filter(resto => resto.name.toLowerCase().includes(action.restaurantName));
            return {...currentState, currentRestaurants: filteredRestaurants ? filteredRestaurants : currentState.mainRestaurants};
        case "REVIEWS_FETCHED":
            return {...currentState, reviews: action.reviews};
        default:
            return {...currentState};
    }
}