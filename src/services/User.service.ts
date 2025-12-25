import type { OwnerRegSchema } from "../Forms/Registration-Owner/OwnerRegistration.types";
import type { RegisterSchema } from "../Forms/Registration-User/UserRegister.types";
import type { UserSchema } from "../pages/UserList/UserList.types";
import { axiosInstance } from "./axios.service";

const registerUser = async(user:RegisterSchema) => {
    try {
        const response = await axiosInstance.post('/api/user/sign-up', user);
        if(response.data) {
            return response.data;
        }
    } catch (e) {
        console.log(e);
    }
}

const registerOwner = async(owner:OwnerRegSchema) => {
    try {
        const response = await axiosInstance.post('api/user', owner, {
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

const deleteUser = async(user_id: string) => {
    try {
        const response = await axiosInstance.delete(`api/user/${user_id}`, {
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

const getUsers = async() => {
    try {
        const response = await axiosInstance.get('api/user/all', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            const users:UserSchema[] = response.data;
            return users;
        }
    } catch(e) {
        console.log(e);
    }
}

const getUser = async(userName: string) => {
    try {
        const response = await axiosInstance.get(`api/user/${userName}`, {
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

export const User = {
    registerUser,
    registerOwner,
    deleteUser,
    getUsers,
    getUser
}