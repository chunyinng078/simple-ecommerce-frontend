import LoginForm from '../../components/shop/LoginForm';
import Nav from '../../components/shop/Nav';
import React, { useEffect } from 'react';

const Login = () => {
    useEffect(() => {
        document.title = 'Login';
    }, []);

    return (
        <>
            <Nav />
            <LoginForm />
        </>
    );
}

export default Login;