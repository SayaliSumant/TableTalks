import { useEffect, useReducer } from "react";
import styles from "./UserList.module.scss";
import Button from "../../components/Button/Button";
import { Link } from "react-router";
import { toast } from "react-toastify";
import Delete from "../../components/DeleteModal/DeleteModal";
import { usersReducer } from "./UserList.reducer";
import { User } from "../../services/User.service";

const UserList = () => {

    const [userListState, dispatch] = useReducer(usersReducer, {users: [], showDeleteModal: false})

    const getUsers = async() => {
        try {
            const response = await User.getUsers();
            console.log(response);
            if(response) {
                dispatch({type: 'USERS_FETCHED', users: response});
            }
        } catch(e) {
            throw e;
        }
    }

    useEffect(() => {
        getUsers();
    }, []);

    const onDeleteClick = (userID: string) => {
        dispatch({type: 'ON_DELETE_USER', userID},)
    }

    const onYesClick = async() => {
        try {
            const userID = userListState.selectedUserID;
                if(userID) {
                    const response = await User.deleteUser(userID);
                if(response.data) {
                    toast.success(response.data);
                } else {
                    toast.error(response.error);
                }
                dispatch({type: 'CLOSE_DELETE_MODAL'});
            }
        } catch(e) {
            console.log(e);
        }
    }

    return (
        <div className={styles.UserDetails}>
        <table className={styles.UserDetailsTable}>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Location</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {userListState.users.map(user => {
                    return(
                        <tr>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.mobile_no}</td>
                            <td className={styles.Actions}>
                                <Link to={`/user/${user.id}`}><Button>View Details</Button></Link>
                                <button onClick={() => onDeleteClick(user.id)}>Delete</button>
                            </td>
                        </tr>
                    )
                }
                )}
            </tbody>
        </table>
        { userListState.showDeleteModal && 
            <Delete 
                onNoClick={() => dispatch({type: 'CLOSE_DELETE_MODAL'})} 
                onYesClick={() => onYesClick()}
            />
        }
        </div>
    )
}

export default UserList;