import type { Restaurant } from "../../components/Restaurant/Restaurant.types";
import type { UserSchema } from "../UserList/UserList.types";

export interface UserDetailsSchema extends UserSchema{
    is_active: boolean;
    restaurants: Restaurant[];
}