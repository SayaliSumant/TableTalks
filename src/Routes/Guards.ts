const getCurrentUser = () => {
    return localStorage.getItem('currentRole');
}


const checkIsAdmin = () => {
    const user = getCurrentUser();
    return user === 'super_admin';
}

const checkIsOwner = () => {
    const user = getCurrentUser();
    return user === 'owner' || user === 'super_admin';
}

const checkIsUserLoggedIn = () => {
    const result = localStorage.getItem('currentToken');
    return result ? true : false;
}



export const Guard = {
    checkIsUserLoggedIn,
    checkIsAdmin,
    checkIsOwner
}