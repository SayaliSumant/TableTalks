import type { Restaurant, RestaurantProps } from "../components/Restaurant/Restaurant.types";
import type { RegisterRestaurantResponse } from "../Forms/Registration-Resto/RestoRegistration.types";
import { axiosInstance } from "./axios.service";

const getRestaurant = async(id:string) => {
    try {
        const response = await axiosInstance.get(`api/restaurant/${id}`);
        if(response.data) {
            const restaurant:Restaurant = response.data.data;
            return restaurant;
        } 
    } catch (e) {
        console.log(e);
    }
}

const addRestaurant = async(restaurant:FormData) => {
    try {
        const response = await axiosInstance.post('/api/restaurant', restaurant, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            const restaurant:RegisterRestaurantResponse = response.data.data;
            return restaurant;
        } 
    } catch (e) {
        console.log(e);
    }
};

const editRestaurant = async(restaurant:FormData, id: string) => {
    try {
        const response = await axiosInstance.put(`/api/restaurant/${id}`, restaurant, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            const restaurant:RegisterRestaurantResponse = response.data.data;
            console.log(restaurant);
            return restaurant;
        } 
    } catch (e) {
        console.log(e);
    }
};

const deleteRestaurant = async(id: string) => {
    try {
        const response = await axiosInstance.delete(`/api/restaurant/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            return response.data.data;
        } 
    } catch (e) {
        console.log(e);
    }
};

const getRestaurants = async(route: string) => {
    try {
        const response = await axiosInstance.get(`/api/${route}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            const data:RestaurantProps[] = response.data.data;
            return data;
        }
    } catch (e) {
        console.log(e);
    }
}


export const restaurant = {
    getRestaurant,
    getRestaurants,
    addRestaurant,
    editRestaurant,
    deleteRestaurant
}