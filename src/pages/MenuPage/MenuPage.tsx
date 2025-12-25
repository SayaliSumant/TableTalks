import { useReducer, useEffect } from "react";
import { useParams } from "react-router";
import { menu } from "../../services/Menu.service";
import { menuReducer } from "./MenuPage.reducer";
import Button from "../../components/Button/Button";
import styles from "./MenuPage.module.scss";

const MenuPage = () => {
    const {restaurantID} = useParams();

    const [menuState, dispatch] = useReducer(menuReducer, {menu: []});

    const getMenu = async() => {
            try {
                if(restaurantID) {
                    const response = await menu.getRestaurantMenu(restaurantID);
                    if(response){
                        dispatch({type: 'MENU_FETCHED', menu: response});
                    }
                }
            } catch(e) {
                console.log(e);
            }
        }
    
        useEffect(() => {
            getMenu();
        }, []);

    return (
        <div className={styles.MenuPage}>
        <h2 className={styles.Heading}>Menu Management</h2>

        {menuState.menu.map((category) => (
            <div className={styles.MenuCategory}>
            <div className={styles.CategoryHeader}>
                <h3>{category.category}</h3>
                <div className={styles.Actions}>
                    <Button>Edit</Button>
                    <Button>Delete</Button>
                </div>
            </div>

            {category.dishes.length === 0 ? (
                <p className="no-dishes">No dishes added yet.</p>
            ) : (
                <ul className={styles.DishList}>
                {category.dishes.map((dish) => (
                    <li className={styles.DishItem}>
                    <div className={styles.DishInfo}>
                        <h4>{dish.name}</h4>
                        <p className="price">Price: {dish.price}</p>
                        <p className="rating">
                        Rating: {dish.rating.toFixed(1)} ({dish.number_of_reviews} reviews)
                        </p>
                    </div>
                    <div className={styles.Actions}>
                        <Button>Edit</Button>
                        <Button>Delete</Button>
                    </div>
                    </li>
                ))}
                </ul>
            )}
            </div>
        ))}
        </div>
    );
};

export default MenuPage;
