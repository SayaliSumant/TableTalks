import type { ChangePasswordSchema } from "../Forms/ChangePassword/ChangePassword.types";
import type { LoginSchema } from "../Forms/Login/Login.types";
import { axiosInstance } from "./axios.service";

const loginUser = async(user:LoginSchema) => {
    try {
        const response = await axiosInstance.post('api/auth/login', user);
        if(response.data) {
            localStorage.setItem('currentToken', response.data.data.token);
            localStorage.setItem('currentRole', response.data.data.role);
            console.log(response.data)
            return response.data;
        }
    } catch (e) {
        console.log(e);
    }
}

const logoutUser = async() => {
    try {
        const response = await axiosInstance.put('/logout', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data){
            return response.data;
        }
    } catch(e) {
        console.log(e);
    }
}

const changePassword = async(passwords: ChangePasswordSchema) => {
    try {
        const response = await axiosInstance.put('api/auth/change-password', passwords, {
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


export const auth = {
    loginUser,
    logoutUser,
    changePassword
}