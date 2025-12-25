import Review from "../../components/Review/Review";
import styles from "./MyReviews.module.scss";
import { useEffect, useReducer } from "react";
import { myReviewReducer } from "./MyReviews.reducer";
import { reviews } from "../../services/Reviews.service";

const MyReviews = () => {
    const [myReviewState, dispatch]  = useReducer(myReviewReducer, {reviews: []});

    const getReviews = async() => {
        try {
            const response = await reviews.getReviews('/review');
            console.log(response);
            if(response) {
                dispatch({type: 'REVIEWS_FETCHED', reviews: response});
            }
        } catch(e) {
            console.log(e);
        }
    }

    useEffect(() => {
        getReviews();
    }, []);

    return (
        <main className={styles.Reviews}>
            <h3>Your Reviews</h3>
            {myReviewState.reviews.map(review => <Review {...review}/>)}
        </main>
    )
}

export default MyReviews;