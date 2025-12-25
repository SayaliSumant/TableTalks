import type { DishProps } from "./Dish.types";
import styles from "./Dish.module.scss";

const Dish = (props: DishProps) => {
    return (
        <div className={styles.Dish}>
            <p>{props.name}</p>
            <p>Price: {props.price}</p>
            <p>Rating: {props.rating ? props.rating : 0}</p>
            <p>Total Reviews: {props.number_of_reviews ? props.number_of_reviews : 0}</p>
        </div>
    )
}

export default Dish;