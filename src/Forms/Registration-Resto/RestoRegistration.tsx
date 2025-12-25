import styles from "./RestoRegistration.module.scss";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import { schema, type RestoRegSchema } from "./RestoRegistration.types";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { Link, useNavigate, useParams } from "react-router";
import { restaurant } from "../../services/Restaurant.service";
import { useEffect, useReducer } from "react";
import { restaurantReducer } from "./RestoRegistration.reducer";

const RestaurantRegister = () => {

    const [restaurantFormState, dispatch] = useReducer(restaurantReducer, {})

    const {restaurantID} = useParams();

    const getRestaurant = async() => {
        try {
            if(restaurantID) {
                const response = await restaurant.getRestaurant(restaurantID);
                console.log('here',response)
                if(response){
                    dispatch({type:'RESTAURANT_FETCHED', restaurant: response});
                }
            }
        } catch(e) {
            console.log(e);
        }
    }

    useEffect(() => {
        if(restaurantID) getRestaurant();
    }, []);

    useEffect(() => {
        if (restaurantFormState?.restaurant) {
            setValue("name", restaurantFormState.restaurant.name);
            setValue("location", restaurantFormState.restaurant.location);
            setValue("contact_no", restaurantFormState.restaurant.contact_no);
            setValue("image", restaurantFormState.restaurant.image_url);
        }
    }, [restaurantFormState])

    const {register, handleSubmit, formState: {errors}, reset, setValue} = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            name: restaurantFormState.restaurant?.name,
            location: restaurantFormState.restaurant?.location,
            contact_no: restaurantFormState.restaurant?.contact_no,
        }
    });

    const navigate = useNavigate();

    const onSubmit:SubmitHandler<RestoRegSchema> = async(data) => {
        try {
            const formData = new FormData();
            formData.append("name", data.name);
            formData.append("location", data.location);
            formData.append("contact_no", data.contact_no);
            formData.append("image", data.image[0])
            if(restaurantID) {
                const response = await restaurant.editRestaurant(formData,restaurantID);
                if(response) {
                    toast.success('Restaurant updated successfully');
                    navigate('/my-restauarants');
                }
            } else {
                const response = await restaurant.addRestaurant(formData);
                if(response) {
                    toast.success('Restaurant Registered succesfully');
                    reset();
                    console.log(data);
                    navigate(`/add-menu/${response}`);
                } else {
                    toast.error('An error occurred');
                }
            }
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <div className={styles.FormContainer}>

            <h2>{restaurantID ? 'Edit Restauarant' : 'Restaurant Registration'}</h2>

            <form className={styles.RegisterForm} onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <Input type="text" {...register('name')} placeholder="Restaurant Name" />
                    {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </div>
                
                <div>
                    <Input type="text" {...register('location')} placeholder="Address" />
                    {errors.location && <ErrorMessage>{errors.location.message}</ErrorMessage>}
                </div>

                <div>
                    <Input type="number" {...register('contact_no')} placeholder="Contact number" />
                    {errors.contact_no && <ErrorMessage>{errors.contact_no.message}</ErrorMessage>}
                </div>

                <div>
                    <input
                        type="file"
                        accept="image/*"
                        {...register('image', { required: true })}
                        />
                    {/* {errors.image && <ErrorMessage>{errors.image.message}</ErrorMessage>}   */}
                </div>

                <div>
                    <Link to={restaurantID ? '/my-restauarants' : '/'}><Button>Cancel</Button></Link>
                    <Button>{restaurantID ? 'Edit Restauarant' : 'Restaurant Registration'}</Button>
                </div>
                
            </form>
        </div>
    )
}
export default RestaurantRegister;