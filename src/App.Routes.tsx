import { createBrowserRouter } from "react-router";
import Home from "./pages/Home/Home";
import Login from "./Forms/Login/Login";
import UserRegister from "./Forms/Registration-User/UserRegister";
import RestaurantRegister from "./Forms/Registration-Resto/RestoRegistration";
import OwnerRegister from "./Forms/Registration-Owner/OwnerRegistration";
import App from "./App";
import MyReviews from "./pages/MyReviews/MyReviews";
import RestaurantPage from "./pages/RestaurantPage/RestaurantPage";
import FoodReview from "./Forms/Review-Food/FoodReview";
import ChangePassword from "./Forms/ChangePassword/ChangePassword";
import RestaurantReview from "./Forms/Review-Resto/RestaurantReview";
import AddMenu from "./Forms/AddMenu/AddMenu";
import Menu from "./components/Menu/Menu";
import { activateRoute } from "./Routes/activateRoutes";
import { Guard } from "./Routes/Guards";
import Fallback from "./components/Fallback/Fallback";
import MyRestaurants from "./pages/MyRestaurants/MyRestaurants";
import UserHome from "./pages/UserHome/UserHome";
import UserList from "./pages/UserList/UserList";
import MenuPage from "./pages/MenuPage/MenuPage";

export const routes = createBrowserRouter([
    {path: '', Component: App , children:[
        {index: true, Component: Home },
        {path: 'login', Component: Login},
        {path: 'sign-up', Component: UserRegister },
        {path: 'new-restaurant', Component: 
            activateRoute(RestaurantRegister, 
                [Guard.checkIsOwner], 
                Fallback)
        },
        {path: 'edit-restaurant/:restaurantID', Component: 
            activateRoute(RestaurantRegister, 
                [Guard.checkIsOwner], 
                Fallback)
        },
        {path: '/add-menu/:restaurantID', Component: 
            activateRoute(AddMenu, 
                [Guard.checkIsUserLoggedIn, Guard.checkIsOwner], 
                Fallback)
        },
        {path: 'owner-registration', Component: 
            activateRoute(OwnerRegister, 
                [Guard.checkIsUserLoggedIn, Guard.checkIsAdmin], 
                Fallback)
        }, 
        {path: 'reviews', Component: 
            activateRoute(MyReviews, 
                [Guard.checkIsUserLoggedIn], 
                Fallback)
        },
        {path: ':restaurantID', Component: 
            activateRoute(RestaurantPage, 
                [], 
                Login)
        },
        {path: '/restaurant/menu/:restaurantID', Component: 
            activateRoute(Menu, 
                [Guard.checkIsUserLoggedIn], 
                Login)
        },
        {path: 'review/:restaurantID', Component: 
            activateRoute(FoodReview, 
                [Guard.checkIsUserLoggedIn], 
                Login)
        },
        {path: 'restaurant-review/:restaurantID', Component: 
            activateRoute(RestaurantReview, 
                [Guard.checkIsUserLoggedIn], 
                Login)
        },
        {path: 'change-password', Component: 
            activateRoute(ChangePassword, 
                [Guard.checkIsUserLoggedIn], 
                Login)
        },
        {path: 'my-restauarants', Component:
            activateRoute(MyRestaurants,
                [Guard.checkIsOwner],
                Fallback
            )
        },
        {path: 'user', Component:
            activateRoute(UserList,
                [Guard.checkIsAdmin],
                Fallback
            )
        },
        {path: 'user/:userID', Component:
            activateRoute(UserHome,
                [Guard.checkIsAdmin],
                Fallback
            )
        },
        {path: 'edit-user/:mode', Component:
            activateRoute(UserRegister,
                [Guard.checkIsUserLoggedIn],
                Fallback
            )
        },
        {path: 'restaurant/view-menu/:restaurantID', Component:
            activateRoute(MenuPage,
                [Guard.checkIsOwner],
                Fallback
            )
        }
    ]}
])

