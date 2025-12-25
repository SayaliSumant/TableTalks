import { Link, useParams } from "react-router";
import styles from "./RestaurantPage.module.scss";
import { useEffect, useReducer } from "react";
import { restaurantReducer } from "./RestaurantPage.reducer";
import Button from "../../components/Button/Button";
import Review from "../../components/Review/Review";
import { restaurant } from "../../services/Restaurant.service";
import { reviews } from "../../services/Reviews.service";
import { dish } from "../../services/Dish.service";
import Dish from "../../components/Dish/Dish";

const RestaurantPage = () => {

    const {restaurantID} = useParams();

    const currentRole = localStorage.getItem('currentRole');

    const [{currentRestaurant, allReviews, topDishes, leastPopularDishes}, dispatch] = useReducer(restaurantReducer, {currentRestaurant: null, allReviews: [], topDishes: [], leastPopularDishes: []});

    const getRestaurant = async() => {
        try {
            if(restaurantID) {
                const currentRestaurant = await restaurant.getRestaurant(restaurantID);
                console.log(currentRestaurant);
                if(currentRestaurant) {
                    dispatch({type: 'RESTAURANT_DETAILS_FETCHED', currentRestaurant});
                } 
                // const allReviews = await reviews.getReviews(`/review/restaurant/${restaurantID}/all`);
                // if(allReviews) {
                //     dispatch({type: 'REVIEWS_FETCHED', allReviews});
                // }
                const topDishes = await dish.getTopFiveDishes(restaurantID);
                console.log(topDishes);
                if(topDishes) {
                    dispatch({type: 'TOP_5_DISHES_FETCHED', dishes: topDishes});
                }
                const lastDishes = await dish.getLastFiveDishes(restaurantID);
                if(lastDishes) {
                    dispatch({type: 'LAST_5_DISHES_FETCHED', dishes: lastDishes});
                }
            }
        } catch (e) {
            console.log(e);
        }
    }

    useEffect( () => {
        getRestaurant();
    }, []);

    if(!currentRestaurant) return <div></div>
    
    return(
        <div className={styles.RestoPage}>
            <div>
                <h1>{currentRestaurant.name}</h1>
                <img src={currentRestaurant.image_url} />
                <h4>Address: {currentRestaurant.location}</h4>
                <p>Rating: {Number(currentRestaurant.rating).toFixed(1)}</p>
                <p>Contact: {currentRestaurant.contact_no}</p>
                {currentRole !== 'user' && <p>Revenue: {currentRestaurant.revenue}</p>}
                <Link to={`/review/${restaurantID}`}><Button>Add Review</Button></Link>
                <Link to={`/restaurant/menu/${restaurantID}`}><Button>Show Menu</Button></Link>
                { currentRole !== 'user' && <Link to={`/add-menu/${restaurantID}`}><Button>Update Menu</Button></Link>}
            </div>
            <div>
                <h2>Reviews</h2>
                {currentRestaurant.dish_reviews.map(review => <Review {...review}/>)}
            </div>
            <div>
                <h3>Popular Dishes</h3>
                <div className={styles.Dishes}>
                {topDishes.map(dish => <Dish {...dish}/>)}
                </div>
            </div>
            <div>
                <h3>Least Popular Dishes</h3>
                <div className={styles.Dishes}>
                {leastPopularDishes.map(dish => <Dish {...dish}/>)}
                </div>
            </div>
        </div>
    )
}

export default RestaurantPage;