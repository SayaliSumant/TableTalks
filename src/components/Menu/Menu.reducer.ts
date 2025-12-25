import type { Action, MenuState } from "./Menu.types";

export const menuReducer = (currentState: MenuState, action: Action) => {
    switch(action.type) {
        case "MENU_FETCHED":
            return {...currentState, menu: action.menu};
        default:
            return {...currentState};
    }
}