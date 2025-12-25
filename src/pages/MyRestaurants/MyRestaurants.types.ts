import type { RestaurantProps } from "../../components/Restaurant/Restaurant.types";

export interface RestaurantState {
    restaurants: RestaurantProps[];
    showDeleteModal: boolean;
    selectedRestaurantID?: string;
}


export type Action = {
    type: 'RESTAURANTS_FETCHED',
    restaurants: RestaurantProps[]
} | {
    type: 'ON_DELETE_RESTAURANT',
    restaurantID: string
} | {
    type: 'CLOSE_DELETE_MODAL',
}