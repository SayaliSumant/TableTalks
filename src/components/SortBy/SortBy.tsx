import { toast } from "react-toastify";
import styles from "./SortBy.module.scss";
import type { SortProps } from "./SortBy.types";
import { restaurant } from "../../services/Restaurant.service";

const SortBy = ({options}:SortProps) => {

    const routes = [
        {option: 'my restaurants', route: '/restaurant'},
        {option: 'all restaurants', route: '/restaurant/all'},
        {option: 'highest rated', route: ''},
        {option: 'least rated', route: ''}
    ];

    const getRestaurants = async(e: React.ChangeEvent<HTMLSelectElement>) => {
        try {
            const option = e.target.value;
            for(const route of routes) {
                if(route.option === option) {
                    const endpoint = route.route;
                    const response = await restaurant.getRestaurants(endpoint);
                    if(response) {
                        const restaurants = response;
                        console.log(restaurants);
                    } else {
                        toast.error('Cannot fetch details');
                    }
                }
            }
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <select className={styles.Select} onChange={(e) => getRestaurants(e)}>
            <option value="">Sort By</option>
            {options.map(option => <option value={option}>{option}</option>)}
        </select>
    )
}

export default SortBy;