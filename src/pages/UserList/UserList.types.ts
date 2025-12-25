import type { RegisterSchema } from "../../Forms/Registration-User/UserRegister.types";

export interface UserSchema extends RegisterSchema {
    id: string;
}

export interface UserListState {
    users: UserSchema[]
    showDeleteModal: boolean;
    selectedUserID?: string;
}


export type Action = {
    type: 'USERS_FETCHED',
    users: UserSchema[]
} | {
    type: 'ON_DELETE_USER',
    userID: string
} | {
    type: 'CLOSE_DELETE_MODAL',
}