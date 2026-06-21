import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Nav from '../../components/shop/Nav';
import loginCheck from '../../components/shop/LoginCheck';
import axios from 'axios';

const Checkout = () => {

    useEffect(() => {
        document.title = 'Checkout';
    }, []);

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);

    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        // take cart from local
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(cart);

        // calculate the total price
        let totalPrice = 0;
        cart.forEach((item) => {
            totalPrice += item.price * item.quantity;
        });
        setTotal(totalPrice);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const expireDate = e.target.expireDate.value;

        //get the current date
        const today = new Date();
        const currentMonth = today.getMonth() + 1;
        const currentYear = today.getFullYear().toString().slice(2, 4);

        const [month, year] = expireDate.split('/');
        // check if the expiration date is valid
        if (month < 1 || month > 12 || year < currentYear || (year === currentYear && month < currentMonth)) {
            setErrorMessage('Invalid expiration date');
            return;
        }

        // clear the message
        setErrorMessage('');

        const token = localStorage.getItem('token');
        
        const auth = {
            headers: {
                'Authorization': `Token ${token}`
            }
        };

        // prepare the order data
        const data = {
            customer: parseInt(localStorage.getItem('user_id')),
            total_amount: parseFloat(cartItems.reduce((count, item) => count + item.price * item.quantity, 0).toFixed(2)),
            status: 'pending',
            delivery_status: 'not_delivered',
            delivery_address: e.target.address.value,
            products: cartItems.map(item => ({ product_id: item.id, quantity: item.quantity }))
        };

        // send the order data to the server
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/orders/', { ...data },auth);

            // clear the cart
            localStorage.setItem('cart', JSON.stringify([]));

            // show the loading animation
            const submitButton = document.getElementById('submit');
            submitButton.remove();
            const loading = document.getElementById('loading');
            loading.classList.remove('hidden');

            // wait 4s for showing animation
            setTimeout(() => {
                navigate('/success');
            }, 4000);


        } catch (err) {
            if (!err.response) {
                setErrorMessage('Server is not available');
            } else if (err.response.status == 400) {
                setErrorMessage(err.response.data.error);
            } else {
                setErrorMessage('Failed to place order');
            }
            return;
        }
    }
    return (
        <>
            <Nav />
            <div className="container mx-auto page-content">
                <Link to="/cart" className="button">Back to cart</Link>
                <div className="flex flex-col items-center justify-center">
                    <p className="title">Checkout</p>
                    {/* message */}
                    {errorMessage && <p className="text-center text-red-500 text-xl">{errorMessage}</p>}

                    {loginCheck() ? (<form className="w-3/4 " onSubmit={handleSubmit}>
                        <p className="title-2">Please enter the details:</p>
                        <div className="my-4 mx-4 px-4 w-full mb-5">
                            <label htmlFor="creditcard">Credit Card (12 digits numbers):</label>
                            <input type="text" id="creditcard" name="creditcard" pattern="\d*" title="12 digits of number" minLength="12" maxLength="12" required />
                            <label htmlFor="expireDate">Expiration Date (MM/YY):</label>
                            <input type="text" id="expireDate" name="expireDate" pattern="^(0[1-9]|1[0-2])\/([0-9]{2})$" title="Date in format MM/YY" maxLength="5" required />
                            <label htmlFor="cvv">CVV (3 digits numbers):</label>
                            <input type="text" id="cvv" name="cvv" pattern="\d*" title="3 digits of number" minLength="3" maxLength="3" required />
                            <label htmlFor="address">Delivery Address:</label>
                            <input type="text" id="address" name="address" minLength="5" required />
                        </div>
                        {/* submit button*/}
                        <button type="submit" id="submit" className="button bg-blue-500">Place Order</button>
                        <div className="loading hidden" id="loading"></div>
                    </form>) : (
                        // Login message if not logged in
                        <div className="my-5 text-2xl">Please <Link to="/login" className="button bg-blue-500">Login</Link> to checkout</div>
                    )}
                </div>
            </div>
        </>

    );
}

export default Checkout;