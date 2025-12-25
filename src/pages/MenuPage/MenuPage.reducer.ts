import type { MenuState } from "../../components/Menu/Menu.types";
import type { Action } from "./MenuPage.types";

export const menuReducer = (currentState: MenuState, action:Action):MenuState => {
    switch(action.type) {
        case "MENU_FETCHED":
            return {...currentState, menu: action.menu};
        default:
            return {...currentState};
    }
}