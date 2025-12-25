import type { Menu } from "../components/Menu/Menu.types";
import type { CategorySchema } from "../Forms/AddMenu/AddMenu.types";
import { axiosInstance } from "./axios.service";

const getRestaurantMenu = async(restaurantID: string) => {
    try {
        const response =  await axiosInstance.get(`/api/menu/${restaurantID}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            console.log(response.data)
            const data:Menu[] = response.data.data;
            return data;
        }
    } catch(e) {
        console.log(e);
    }
}

const getCategories = async(id: string) => {
    try {
        console.log(id);
        const response = await axiosInstance.get(`/api/menu/categories/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            console.log(response.data)
            return response.data;
        } 
    } catch (e) {
        console.log(e);
    }
}

const addCategory = async(category:CategorySchema) => {
    try {
        const response = await axiosInstance.post('/api/menu/category', category, {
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

export const menu = {
    getRestaurantMenu,
    getCategories,
    addCategory
}