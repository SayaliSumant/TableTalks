import type { RestaurantProps } from "./Restaurant.types";
import styles from "./Restaurant.module.scss";
import { Link } from "react-router";

const Restaurant = (props: RestaurantProps) => {
    return (
        <div className={styles.Restaurant}>
            <img src={props.image_url} alt="Image" />
            <div className={styles.Content}>
                <Link to={`/${props.id}`}><h3>{props.name}</h3></Link>
                <span>Rating: {props.rating}</span>
                <p>Location: {props.location}</p>
            </div>
        </div>
    )
}

export default Restaurant;
