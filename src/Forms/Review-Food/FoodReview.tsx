import { Link, useNavigate, useParams } from "react-router";
import Button from "../../components/Button/Button";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import Input from "../../components/Input/Input";
import styles from "./FoodReview.module.scss";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, type FoodReviewSchema, type Review } from "./FoodReview.types";
import { useEffect, useReducer } from "react";
import { foodReviewReducer } from "./FoodReview.reducer";
import { toast } from "react-toastify";
import { reviews } from "../../services/Reviews.service";
import { dish } from "../../services/Dish.service";
import { menu } from "../../services/Menu.service";

const FoodReview = () => {
    const {restaurantID} = useParams();

    const navigate = useNavigate();

    const [foodReviewState, dispatch] = useReducer(foodReviewReducer, {categories: []});


    const {handleSubmit, formState: {errors}, register} = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit:SubmitHandler<FoodReviewSchema> = async(data) => {
        try {
            console.log('form submitting')
            const review: Review = {
                restaurant_id: restaurantID ? restaurantID : '',
                menu_id: data.category_id,
                dish_id: data.dish_id,
                quantity: data.quantity,
                rating: foodReviewState.rating ? foodReviewState.rating : 0,
                message: data.message
            }
            console.log(review);
            if(review) {
                const response = await reviews.postFoodReview(review);
                if(response.data) {
                    toast.success(response.data);
                    navigate(`/restaurant-review/${restaurantID}`);
                } else {
                    toast.error(response.error);
                }
            }
        } catch(e) {
            console.log(e);
        } 
    };

    const getCategories = async() => {
        try {
            if(restaurantID) {
                const categories = await menu.getCategories(restaurantID);
                dispatch({type: 'CATEGORIES_FETCHED', categories});
                console.log(categories)
            }
        } catch(e) {
            console.log(e);
        }
    }

    useEffect(() => {
        getCategories()
    }, []);

    const getDishes = async(e: React.ChangeEvent<HTMLSelectElement>) => {
         try {
            if(restaurantID) {
                const categoryID = e.target.value;
                const dishes = await dish.getDishes(categoryID, restaurantID);
                dispatch({type: 'DISHES_FETCHED', dishes});
            }
        } catch(e) {
            console.log(e);
        }
    }

    return (
        <div className={styles.FormContainer}>

            <h2>Food Review</h2>

            <form className={styles.FoodReviewForm} onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <select className={styles.Select} {...register('category_id')} onChange={(e) => getDishes(e)}>
                        <option value="">Select Category</option>
                        {foodReviewState.categories.map(category => <option value={category.menu_id}>{category.category}</option>)}
                    </select>
                    {errors.category_id && <ErrorMessage>{errors.category_id.message}</ErrorMessage>}
                </div>
                
                <div>
                    <select className={styles.Select} {...register('dish_id')}>
                        <option value="">Select Dish</option>
                        {foodReviewState.dishes?.map(dish => <option value={dish.id}>{dish.name}</option>)}
                    </select>
                    {errors.dish_id && <ErrorMessage>{errors.dish_id.message}</ErrorMessage>}
                </div>

                <div>
                    <Input type="number" {...register('quantity')} placeholder="Quantity" />
                    {errors.quantity && <ErrorMessage>{errors.quantity.message}</ErrorMessage>}
                </div>

                <div className={styles.Rate}>
                    <span onClick={() => dispatch({type: 'FOOD_RATED', rating: 1.0})}>1</span>
                    <span onClick={() => dispatch({type: 'FOOD_RATED', rating: 2.0})}>2</span>
                    <span onClick={() => dispatch({type: 'FOOD_RATED', rating: 3.0})}>3</span>
                    <span onClick={() => dispatch({type: 'FOOD_RATED', rating: 4.0})}>4</span>
                    <span onClick={() => dispatch({type: 'FOOD_RATED', rating: 5.0})}>5</span>
                </div>

                <div>
                    <textarea {...register('message')} placeholder="message" rows={4} cols={30}></textarea>
                    {errors.message && <ErrorMessage>{errors.message.message}</ErrorMessage>}
                </div>

                <div>
                    <Link to={`/${restaurantID}`}><Button>Cancel</Button></Link>
                    <Button>Submit</Button>
                </div>
                
            </form>
        </div>
    )
}


export default FoodReview;
