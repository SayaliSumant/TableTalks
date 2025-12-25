import styles from "./Menu.module.scss";
import { useEffect, useReducer } from "react";
import { menuReducer } from "./Menu.reducer";
import Button from "../Button/Button";
import { useParams, Link } from "react-router";
import { menu } from "../../services/Menu.service";
import Dish from "../Dish/Dish";

const Menu = () => {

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
        <div className={styles.Menu}>
            <h1>Our Menu</h1>
            <Link to={`/${restaurantID}`}><Button>Back</Button></Link>
            {menuState.menu.map(section => {
                return(
                    <div>
                        <h3>{section.category}</h3>
                        <div className={styles.Category}>
                            {section.dishes.map(dish => <Dish {...dish}/>)}
                        </div>
                    </div>
                )
            })}

            {/* {props.menu && props.menu.map(section => {
                return(
                    <div>
                        <h3>{section.category}</h3>
                        <div className={styles.Category}>
                        {section.dishes.map(dish => <Dish {...dish}/>)}
                        </div>
                    </div>
                )
            })} */}
        </div>
    )
}

export default Menu;