function loginCheck() {
    const token = localStorage.getItem('token');
    const is_active = localStorage.getItem('is_active');
    const is_staff = localStorage.getItem('is_staff');
    if (!token || is_active === 'false' || is_staff === 'true' || is_active === false || is_staff === true || is_active === '0' || is_staff === '1' || is_active === 0 || is_staff === 1 || is_active === null || is_staff === null) {
        return false;
    }
    return true;
}

export default loginCheck;