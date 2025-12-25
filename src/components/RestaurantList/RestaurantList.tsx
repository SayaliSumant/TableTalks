import type { Role } from "../Header/Header.types";
import Restaurant from "../Restaurant/Restaurant";
import SearchBar from "../SearchBar/SearchBar";
import styles from "./RestaurantList.module.scss";
import { useEffect, useReducer, useRef } from "react";
import { restaurantsReducer } from "./RestaurantList.reducer";
import { restaurant } from "../../services/Restaurant.service";
import type { RestaurantListProps } from "./RestaurantList.types";

const RestaurantList = (props: RestaurantListProps) => {
    
    const userRole:Role = localStorage.getItem('currentRole') as Role;

    const paginationInput = useRef<HTMLInputElement |null>(null);

    const [restaurantListState, dispatch] = useReducer(restaurantsReducer, 
        {   
            currentRestaurants: [], 
            mainRestaurants: [], 
            reviews: [], 
            currentIndex: 0,
            listLength: 4
        });

    const getRestaurants = async(e?: React.ChangeEvent<HTMLSelectElement>, endpoint: string = 'restaurant/all') => {
        try {
            const route = e ? e.target.value : endpoint;
            console.log(route);
            const response = await restaurant.getRestaurants(route);
            if(response) {
                const restaurants = response;
                console.log('this', restaurants)
                dispatch({type:'RESTAURANT_LIST_FETCHED', restaurants});
                displayRestaurants()
            } 
        } catch (e) {
            console.log(e)
        }
    }

    const onChange = () => {
        const num = Number(paginationInput.current?.value);
        dispatch({type: 'PAGINATION_SET', length: num});
    }

    const displayRestaurants = (mode ?: 'PREV'|'NEXT') => {
        if(mode) {
            console.log(mode);
            const maxLen = restaurantListState.mainRestaurants.length > restaurantListState.listLength*2 ? restaurantListState.listLength*2 : restaurantListState.mainRestaurants.length;
            const currentIndex = mode === 'PREV' ? restaurantListState.currentIndex - maxLen : restaurantListState.currentIndex;
            dispatch({type: 'SET_CURRENT_INDEX', currentIndex});
        }
        dispatch({type: 'SET_RESTAURANTS'});
    }
    
    useEffect( () => {
        getRestaurants();
    }, []);

    return (
        <main className={styles.RestaurantList}>
            <div className={styles.Header}>
                <SearchBar onSearch={dispatch}/>

                { userRole && userRole !== 'user' && 
                    <select className={styles.Select} onChange={(e) => getRestaurants(e)}>
                        <option value="/restaurant/all">All Restaurants</option>
                        <option value="restaurant">My Restaurants</option>
                    </select>
                }
            </div>
            <div className={styles.Restaurants}>
                {restaurantListState.currentRestaurants.map(resto => <Restaurant {...resto}/>)}
                {props && props.restaurants?.map(resto => <Restaurant {...resto}/>)}
            </div>
            <div className={styles.PaginationBtn}>
                <input type="number" ref={paginationInput} onChange={onChange}/>
                <svg onClick={() => displayRestaurants('PREV')} xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M640-80 240-480l400-400 71 71-329 329 329 329-71 71Z"/></svg>
                <svg onClick={() => displayRestaurants('NEXT')} xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg>
            </div>
        </main>
    )
}

export default RestaurantList;