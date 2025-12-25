import type { Dish } from "../components/Dish/Dish.types";
import type { DishSchema } from "../Forms/AddMenu/AddMenu.types";
import { axiosInstance } from "./axios.service"

const addDishes = async(restaurant_id:string, menu: DishSchema[]) => {
    try {
        const response =  await axiosInstance.post('/api/dish', {restaurant_id, menu}, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            return response.data;
        }
    } catch(e) {
        console.log(e);
    }
}


const getTopFiveDishes = async(id: string) => {
    try {
        const response = await axiosInstance.get(`/api/dish/top_five/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });;
        if(response.data) {
            const dishes:Dish[] = response.data.data;
            return dishes;
        } 
    } catch (e) {
        console.log(e);
    }
}

const getLastFiveDishes = async(id: string) => {
    try {
        const response = await axiosInstance.get(`/api/dish/bottom_five/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });;
        if(response.data) {
            const dishes:Dish[] = response.data.data;
            return dishes;
        } 
    } catch (e) {
        console.log(e);
    }
}

const getDishes = async(categoryID: string, restaurantID: string) => {
    try {
        console.log(categoryID, restaurantID);
        const response = await axiosInstance.get(`/api/dish/${restaurantID}/${categoryID}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            return response.data;
        } 
    } catch (e) {
        console.log(e);
    }
}


export const dish = {
    addDishes,
    getTopFiveDishes,
    getLastFiveDishes,
    getDishes,
}