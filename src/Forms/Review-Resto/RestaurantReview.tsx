import { Link, useNavigate, useParams } from "react-router";
import styles from "./RestaurantReview.module.scss";
import Button from "../../components/Button/Button";
import { useReducer } from "react";
import { restaurantReviewReducer } from "./RestaurantReview.reducer";
import type { RestaurantReviewStructure } from "./RestaurantReview.types";
import { toast } from "react-toastify";
import Rating from "../../components/Rating/Rating";
import { reviews } from "../../services/Reviews.service";

const RestaurantReview = () => {

    const {restaurantID} = useParams();

    const navigate = useNavigate();

    const [reviewState, dispatch] = useReducer(restaurantReviewReducer, 
        {food: 0, cleanliness: 0, ambience: 0, service: 0});

    const onSubmit = async() => {
        try {
            const review:RestaurantReviewStructure = {
                restaurant_id: restaurantID ?  restaurantID : '',
                food: reviewState.food,
                cleanliness: reviewState.cleanliness,
                ambience: reviewState.ambience,
                service: reviewState.service
            }
            const response = await reviews.postRestaurantReview(review);
            if(response.data) {
                toast.success(response.data);
                navigate('/');
            } else {
                toast.error(response.error);
            }
        } catch(e) {

        }
    }

    return (
        <div className={styles.FormContainer}>

            <h2>Restaurant Review</h2>

            <div className={styles.RestoReviewForm}>
                <div>
                    <h3>Food Rating: </h3>
                    <Rating onNumberClick={dispatch} ratingField="Food"/>
                </div>

                <div>
                    <h3>Cleanliness: </h3>
                    <Rating onNumberClick={dispatch} ratingField='Cleanliness' />
                </div>

                <div>
                    <h3>Ambience: </h3>
                    <Rating onNumberClick={dispatch} ratingField='Ambience' />
                </div>

                <div>
                    <h3>Service: </h3>
                    <Rating onNumberClick={dispatch} ratingField='Service' />
                </div>

    
                <div>
                    <Link to={'/'}><Button>Cancel</Button></Link>
                    <Button onClick={onSubmit}>Submit</Button>
                </div>
                
            </div>
        </div>
    )
}

export default RestaurantReview;