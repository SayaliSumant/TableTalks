import type { Action, UserListState } from "./UserList.types";

export const usersReducer = (currentState: UserListState, action: Action):UserListState => {
    switch(action.type) {
        case "USERS_FETCHED":
            return {...currentState, users: action.users};
        case "ON_DELETE_USER":
            return {...currentState, showDeleteModal: true, selectedUserID: action.userID};
        case "CLOSE_DELETE_MODAL":
            return {...currentState, showDeleteModal: false};
        default:
            return {...currentState};
    }
}