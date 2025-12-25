import type { ReviewProps } from "../components/Review/Review.types";
import type { Review } from "../Forms/Review-Food/FoodReview.types";
import type { RestaurantReviewStructure } from "../Forms/Review-Resto/RestaurantReview.types";
import { axiosInstance } from "./axios.service";

const postFoodReview = async(review: Review) => {
    try {
        const response =  await axiosInstance.post('/api/review/dish', review, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            console.log(response.data);
            return response.data;
        }
    } catch(e) {
        console.log(e);
    }
} 

const postRestaurantReview = async(review: RestaurantReviewStructure) => {
    try {
        const response =  await axiosInstance.post('/api/review/restaurant', review, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            console.log(response.data);
            return response.data;
        }
    } catch(e) {
        console.log(e);
    }
} 

const getReviews = async(endpoint:string) => {
    try {
        const response = await axiosInstance.get(`/api${endpoint}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            const reviews: ReviewProps[] = response.data;
            return reviews;
        }
    } catch(e) {
        console.log(e);
    }
}

const deleteReview = async(reviewID: string) => {
    try {
        const response = await axiosInstance.delete(`/api/${reviewID}`, {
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

const getReview = async(reviewID: string) => {
    try {
        const response = await axiosInstance.delete(`/api/${reviewID}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            const reviews: ReviewProps = response.data;
            return reviews;
        }
    } catch(e) {
        console.log(e);
    }
}

const editReview = async(review: Review) => {
    try {
        const response =  await axiosInstance.put('/api/review/dish', review, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('currentToken')}`
            }
        });
        if(response.data) {
            console.log(response.data);
            return response.data;
        }
    } catch(e) {
        console.log(e);
    }
} 
export const reviews = {
    getReviews,
    deleteReview,
    editReview,
    getReview,
    postFoodReview,
    postRestaurantReview
}