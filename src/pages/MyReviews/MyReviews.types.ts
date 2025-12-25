import type { Review } from "../../components/Review/Review.types";

export interface MyReviewsState {
    reviews: Review[];
}


export type Action = {
    type: 'REVIEWS_FETCHED',
    reviews: Review[]
}