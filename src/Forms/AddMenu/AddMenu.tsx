import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import styles from "./AddMenu.module.scss";
import { useEffect, useReducer, useRef } from "react";
import { menuReducer } from "./AddMenu.reducer";
import { dish } from "../../services/Dish.service";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dishSchema, type CategorySchema, type DishSchema } from "./AddMenu.types";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import { toast } from "react-toastify";
import { useParams, useNavigate, Link } from "react-router";
import { menu } from "../../services/Menu.service";

const AddMenu = () => {

    const {restaurantID} = useParams();

    const newCategory = useRef<HTMLInputElement|null>(null);

    const navigate = useNavigate();

    const [menuState, dispatch] = useReducer(menuReducer, {categories: [], dishes: [] , addCategory: false});
    
    const getCategories = async() => {
        try {
            if(restaurantID) {
                const categories = await menu.getCategories(restaurantID);
                dispatch({type: 'CATEGORIES_FETCHED', categories});
            }
        } catch(e) {
            console.log(e);
        }
    }
    
    const addCategory = async() => {
        try {
            if(!restaurantID) return;
            const category:CategorySchema = {
                restaurant_id: restaurantID,
                category: newCategory.current?.value
            };
            const response = await menu.addCategory(category);
            console.log(response);
            if(response) {
                getCategories();
                menuState.addCategory = false;
            }
        } catch(e) {
            console.log(e);
        }
    }

    const {register, handleSubmit, reset, formState: {errors}} = useForm({
        resolver: zodResolver(dishSchema)
    });

    const onSubmit:SubmitHandler<DishSchema> = async(data) => {
        try {
            dispatch({type: 'DISH_ADDED', dish: data});
            console.log(menuState.dishes);
            reset({'name': '', price: 0});
        } catch(e) {
            console.log(e);
        }
    }

    const postMenu = async() => {
        try {
            if(restaurantID) {
                const response = await dish.addDishes(restaurantID, menuState.dishes);
                if(response) {
                    reset();
                    toast.success('Dishes Added Successfully');
                    navigate(`/${restaurantID}`)
                }
            }
        } catch(e) {
            console.log(e);
        }
    }

    useEffect(()=> {
        getCategories();
    }, []);
    
    if(!menuState.categories) {
        menuState.addCategory = true;
    } 

    return (
        <div className={styles.FormContainer}>

            <h2>Add Menu</h2>

            <form className={styles.RegisterForm} onSubmit={handleSubmit(onSubmit)}>

                { menuState.addCategory &&
                    <div>
                        <input className={styles.Input} type="text" placeholder="Enter new category" name="category" ref={newCategory}/>
                        <Button type="button" onClick={addCategory}>Add</Button>
                    </div>
                }

                { !menuState.addCategory && 
                    <div>

                        <select className={styles.Select} {...register('menu_id')}>
                            {menuState.categories.map(option => <option value={option.menu_id}>{option.category}</option>)}
                        </select>

                        <Button onClick={() => menuState.addCategory = true}>Add Category</Button>
                    </div>
                }
                
                <div>
                    <Input type="text" placeholder="Dish Name" {...register('name')}/>
                    {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </div>

                <div>
                    <Input type="number" placeholder="Price" {...register('price')}/>
                    {errors.price && <ErrorMessage>{errors.price.message}</ErrorMessage>}
                </div>

                <div>
                    <Button type="submit">Add</Button>
                </div>
            </form>
                <Button onClick={postMenu}>Submit</Button>
                <Link to={`/${restaurantID}`}><Button>Back</Button></Link>
        </div>
    )
}

export default AddMenu;