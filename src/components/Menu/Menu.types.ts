import type { Dish } from "../Dish/Dish.types";

export interface MenuState {
    menu: Menu[];
}

export interface Menu {
    category: string;
    dishes: Dish[];
}


export interface MenuProps {
    menu ?: Menu[];
}

// interface Dish {
//     name: string;
//     price: string;
//     rating: number;
// }

export type Action = {
    type: 'MENU_FETCHED',
    menu: Menu[]
}