import { useParams } from "react-router";
import styles from "./UserHome.module.scss";
import { User } from "../../services/User.service";
import { useEffect, useState } from "react";
import type { UserDetailsSchema } from "./UserHome.types";
import RestaurantList from "../../components/RestaurantList/RestaurantList";

const UserHome = () => {
    const {userID} = useParams();

    const [user, setUser] = useState<UserDetailsSchema | null>(null);

    const getUser = async() => {
        try {
            if(userID) {
                const response = await User.getUser(userID);
                if(response) {
                    setUser(response);
                } 
            }
        } catch(e) {
            throw e;
        }
    }

    useEffect(() => {
        getUser();
    }, []);

    if(!user) return <div>Cannot get Details</div>

    return (
    <div className={styles.UserHome}>
      <section className={styles.UserDetails}>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <p>{user.mobile_no}</p>
      </section>

      <section className="restaurant-info">
        <RestaurantList restaurants={user.restaurants}/>
      </section>
    </div>
  );
};

export default UserHome;