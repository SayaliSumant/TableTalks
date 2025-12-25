import Button from "../Button/Button";
import styles from "./Header.module.scss";
import type { Role } from "./Header.types";
import { Link, useNavigate } from "react-router";


const Header = () => {

    const userRole:Role = localStorage.getItem('currentRole') as Role;

    const navigate = useNavigate();
    
    const onLogOut = async() => {
        try {
            localStorage.removeItem('currentToken');
            localStorage.removeItem('currentRole');
            navigate('/');
        } catch(e){
            console.log(e)
        }
    }

    return (

        <header className={styles.Header}>

            <nav>

                <div className={styles.Heading}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#394353"><path d="M120-120v-118q-17.33-1.67-29.95-14.31Q77.44-264.94 75.33-283L40-675.33h20.78q19.12 0 33.67 13.33T111-629.67l25.33 272.34h188.34q27 0 46.83 19.83t19.83 46.83v53.34h-40.66V-120H304v-117.33H166.67V-120H120Zm326.67 0v-330.67H202q0-27.66 19.58-47.16 19.59-19.5 47.09-19.5h422.66q27.5 0 47.09 19.58Q758-478.17 758-450.67H513.33V-120h-66.66ZM283.33-610.67V-644q0-64.35 45.83-110.18Q374.98-800 439.33-800h7.34v-120h66.66v120h7.34q64.66 0 110 45.82Q676-708.35 676-644v33.33H283.33Zm75-66.66h243.34q-7-26.34-29.67-41.17-22.67-14.83-51.33-14.83h-81.34q-28.82 0-52.41 14.83-23.59 14.83-28.59 41.17ZM610-120v-117.33h-40.67v-53.34q0-27 19.84-46.83Q609-357.33 636-357.33h188.67L850-629.67q1.7-19.09 16.19-32.38 14.48-13.28 33.32-13.28H920L885-283q-2.05 18.06-14.86 30.69Q857.33-239.67 840-238v118h-46v-117.33H656V-120h-46ZM480-677.33Z"/></svg>
                    <Link to={'/'}><h1>TableTalks</h1></Link>
                </div>

                <div className={styles.HeaderItems}>
                    { !userRole && <Link to={'login'}><Button>Login</Button></Link> }
                    { userRole && 
                        <>
                            { userRole === 'super_admin' &&
                                <>
                                    <Link to={'owner-registration'}><Button>Add Owner</Button></Link>  
                                    <Link to={'user'}><Button>View Users</Button></Link>
                                </>
                            }

                            <div className={styles.UserIcon}>

                                <svg xmlns="http://www.w3.org/2000/svg" height="38px" viewBox="0 -960 960 960" width="38px" fill="#394353"><path d="M226-262q59-42.33 121.33-65.5 62.34-23.17 132.67-23.17 70.33 0 133 23.17T734.67-262q41-49.67 59.83-103.67T813.33-480q0-141-96.16-237.17Q621-813.33 480-813.33t-237.17 96.16Q146.67-621 146.67-480q0 60.33 19.16 114.33Q185-311.67 226-262Zm253.88-184.67q-58.21 0-98.05-39.95Q342-526.58 342-584.79t39.96-98.04q39.95-39.84 98.16-39.84 58.21 0 98.05 39.96Q618-642.75 618-584.54t-39.96 98.04q-39.95 39.83-98.16 39.83ZM480.31-80q-82.64 0-155.64-31.5-73-31.5-127.34-85.83Q143-251.67 111.5-324.51T80-480.18q0-82.82 31.5-155.49 31.5-72.66 85.83-127Q251.67-817 324.51-848.5T480.18-880q82.82 0 155.49 31.5 72.66 31.5 127 85.83Q817-708.33 848.5-635.65 880-562.96 880-480.31q0 82.64-31.5 155.64-31.5 73-85.83 127.34Q708.33-143 635.65-111.5 562.96-80 480.31-80Zm-.31-66.67q54.33 0 105-15.83t97.67-52.17q-47-33.66-98-51.5Q533.67-284 480-284t-104.67 17.83q-51 17.84-98 51.5 47 36.34 97.67 52.17 50.67 15.83 105 15.83Zm0-366.66q31.33 0 51.33-20t20-51.34q0-31.33-20-51.33T480-656q-31.33 0-51.33 20t-20 51.33q0 31.34 20 51.34 20 20 51.33 20Zm0-71.34Zm0 369.34Z"/></svg>
                                <svg xmlns="http://www.w3.org/2000/svg" height="38px" viewBox="0 -960 960 960" width="30px" fill="#000000"><path d="M480-360 280-560h400L480-360Z"/></svg>
                                
                                <ul className={styles.Dropdown}>

                                    <Link to={'reviews'}><li>My Reviews</li></Link>
                                    {/* <Link to={'edit-user/edit'}><li>Edit Profile</li></Link> */}

                                    { userRole !== 'user' && 
                                        <>
                                            <Link to={'new-restaurant'}><li>Add Restaurant</li></Link>
                                            <Link to={'my-restauarants'}><li>View Restaurants</li></Link>
                                        </>
                                    }

                                    <Link to={'change-password'}><li>Change Password</li></Link>

                                    <Link to={'/'}><li onClick={onLogOut}>Logout</li></Link>

                                </ul>

                            </div>
                        </>
                    }
                </div>

            </nav>

        </header>

    )
}

export default Header;