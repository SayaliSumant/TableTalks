import type { Action } from "../RestaurantList/RestaurantList.types";

export interface SearchBarProps {
    onSearch: React.ActionDispatch<[action: Action]>
}