import SignupForm from '../../components/shop/SignupForm';
import Nav from '../../components/shop/Nav';
import React, { useEffect } from 'react';
const Signup = () => {
    useEffect(() => {
        document.title = 'Signup';
    }, []);
    return (
        <>
            <Nav />
            <SignupForm />
        </>
    );
}

export default Signup; 