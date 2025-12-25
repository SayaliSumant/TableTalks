import type { Action, MenuState } from "./AddMenu.types";

export const menuReducer = (currentState: MenuState, action:Action) => {
    switch(action.type) {
        case "CATEGORIES_FETCHED":
            return {...currentState, categories: action.categories};
        case "DISH_ADDED":
            const newDishes = [...currentState.dishes];
            newDishes.push(action.dish);
            console.log(newDishes);
            return {...currentState, dishes: newDishes};
        default:
            return {...currentState};
    }
}