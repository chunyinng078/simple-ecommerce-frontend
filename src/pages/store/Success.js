import { Link } from 'react-router-dom';
import React, { useEffect } from 'react';
import Nav from '../../components/shop/Nav';

const Success = () => {
    useEffect(() => {
        document.title = 'Order Success';
    }, []);

    // show success message
    return (
        <>
            <div>
                <Nav />
            </div>
            <div className="container mx-auto page-content ">
                <div className="flex flex-col items-center justify-center">
                    <h1 className="title">Order Placed</h1>
                    <p>Your order has been placed successfully! You could trace the order on trace order page.</p>
                    <Link to="/products" className="button">Back to products</Link>
                </div>
            </div>
        </>
    );
}

export default Success;