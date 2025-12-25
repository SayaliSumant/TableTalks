import type { Action, MyReviewsState } from "./MyReviews.types";

export const myReviewReducer = (currentState: MyReviewsState, action: Action) => {
    switch(action.type) {
        case "REVIEWS_FETCHED":
            return {...currentState, reviews: action.reviews};
        default:
            return {...currentState};
    }
}