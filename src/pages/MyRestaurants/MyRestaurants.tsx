import { useEffect, useReducer } from "react";
import { restaurant } from "../../services/Restaurant.service";
import styles from "./MyRestaurants.module.scss";
import Button from "../../components/Button/Button";
import { Link } from "react-router";
import { toast } from "react-toastify";
import Delete from "../../components/DeleteModal/DeleteModal";
import { restaurantReducer } from "./MyRestaurants.reducer";

const MyRestaurants = () => {

    const [restauarantState, dispatch] = useReducer(restaurantReducer, {restaurants: [], showDeleteModal: false})

    const getRestaurants = async() => {
        try {
            const response = await restaurant.getRestaurants('restaurant');
            console.log(response);
            if(response) {
                dispatch({type: 'RESTAURANTS_FETCHED', restaurants: response});
            }
        } catch(e) {
            throw e;
        }
    }

    useEffect(() => {
        getRestaurants();
    }, []);

    const onDeleteClick = (restaurantID: string) => {
        dispatch({type: 'ON_DELETE_RESTAURANT', restaurantID},)
    }

    const onYesClick = async() => {
        try {
            const restaurantID = restauarantState.selectedRestaurantID;
                if(restaurantID) {
                    const response = await restaurant.deleteRestaurant(restaurantID);
                if(response) {
                    toast.success('Restaurant deleted sucessfully');
                } else {
                    toast.error(response.error);
                }
                dispatch({type: 'CLOSE_DELETE_MODAL'});
            }
        } catch(e) {
            console.log(e);
        }
    }

    return (
        <div className={styles.RestaurantDetails}>
        <table className={styles.RestaurantDetailsTable}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Location</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {restauarantState.restaurants.map(restaurant => {
                    return(
                        <tr>
                            <td>{restaurant.name}</td>
                            <td>{restaurant.contact_no}</td>
                            <td>{restaurant.location}</td>
                            <td className={styles.Actions}>
                                <Link to={`/edit-restaurant/${restaurant.id}`}><Button>Edit</Button></Link>
                                <Button onClick={() => onDeleteClick(restaurant.id)}>Delete</Button>
                                <Link to={`/restaurant/view-menu/${restaurant.id}`}><Button>View Menu</Button></Link>
                            </td>
                        </tr>
                    )
                }
                )}
            </tbody>
        </table>
        { restauarantState.showDeleteModal && 
            <Delete 
                onNoClick={() => dispatch({type: 'CLOSE_DELETE_MODAL'})} 
                onYesClick={() => onYesClick()}
            />
        }
        </div>
    )
}

export default MyRestaurants;