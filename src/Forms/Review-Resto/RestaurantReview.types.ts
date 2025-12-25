export interface RestaurantReviewState {
    food: number;
    cleanliness: number;
    ambience: number;
    service: number;
};

export type Action = {
    type: 'FOOD_RATED',
    food: number
} | {
    type: 'CLEANLINESS_RATED',
    cleanliness: number
} | {
    type: 'AMBIENCE_RATED',
    ambience: number
} | {
    type: 'SERVICE_RATED',
    service: number
} 


export interface RestaurantReviewStructure extends RestaurantReviewState{
    restaurant_id: string;
}