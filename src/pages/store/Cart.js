import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../../components/shop/Nav';

const Cart = () => {

    useEffect(() => {
        document.title = 'Cart';
    }, []);

    const [cartItems, setCartItems] = useState([]);

    // take cart from local storage
    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(cart);
    }, []);

    // update cart
    const updateCart = (newCart) => {
        setCartItems(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    // add item to cart
    const addItem = (id) => {
        const newCart = cartItems.map((item) => {
            if (item.id === id) {
                return { ...item, quantity: item.quantity + 1 };
            }
            return item;
        });
        updateCart(newCart);
    };

    // reduce item from cart
    const reduceItem = (id) => {
        const newCart = cartItems.map((item) => {
            if (item.id === id && item.quantity > 1) {
                return { ...item, quantity: item.quantity - 1 };
            }
            return item;
        });
        updateCart(newCart);
    };

    // remove item from cart
    const removeItem = (id) => {
        const newCart = cartItems.filter((item) => item.id !== id);
        updateCart(newCart);
    };

    // clear cart
    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('cart');
    };

    // check stock
    const checkStock = (id) => {
        const product = cartItems.find((item) => item.id === id);
        if (product.stock < product.quantity) {
            return false;
        }
        return true;
    };

    return (
        <>
            <Nav />
            <div className="container mx-auto">
                {cartItems.length === 0 ? (
                    <>
                        {/* if no item in cart */}
                        <div className="page-content">
                            <h2 className="text-3xl font-bold text-center">Cart</h2>
                            <div className="flex flex-col items-center justify-center">
                                <p className="title-2 mt-5">Your cart is empty!</p>
                            </div>
                            <div className="flex justify-center ">
                                <Link to="/products" className="button">Back to Products</Link>
                            </div>
                        </div>
                    </>
                ) : (
                    // if have item in cart
                    <div className="page-content">
                        <Link to="/products" className="button ">Back to Products</Link>

                        <h2 className="text-3xl font-bold text-center my-5">Cart</h2>

                        {/* cart summary */}
                        <div className="mb-5">
                            <h3 className="title-2">Cart Summary</h3>
                            <div className="mb-5 ml-5">
                                <p className="text-xl">Total items: {cartItems.length}</p>
                                <p className="text-xl">Total quantity: {cartItems.reduce((count, item) => count + item.quantity, 0)}</p>
                                <p className="text-xl">Total price: HKD ${cartItems.reduce((count, item) => count + item.price * item.quantity, 0).toFixed(2)}</p>
                            </div>

                            {/* check if product have stock*/}
                            {cartItems.map((product) => (
                                !checkStock(product.id) && (
                                    <div key={product.id} className="flex justify-center">
                                        <p className="text-center text-red-500 text-xl">{product.name} is out of stock. Please remove them or adjust the quantity.</p>
                                    </div>
                                )
                            ))}
                            {cartItems.every(product => checkStock(product.id)) && (
                                <Link to="/checkout" className="button bg-green-500 hover:bg-green-700 ">Checkout</Link>
                            )}
                        </div>

                        <div>
                            <h3 className="title-2">Cart information</h3>
                            <div className="flex justify-end">
                                <button className="button bg-red-500 hover:bg-red-700" onClick={clearCart}>
                                    Clear Cart
                                </button>
                            </div>

                            {/* show cart content */}
                            {cartItems.map((product) => (
                                <div key={product.id} className="mt-2 flex flex-col md:flex-row justify-between items-center product-card">
                                    <div className="flex-shrink-0 mb-0 mr-4">
                                        <img className="h-32 w-32 object-contain rounded" src={`data:image/jpeg;base64,${product.image_base64}`} alt={product.name} />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="text-lg font-bold">{product.name}</h3>
                                        <p className="text-lg text-gray-600">{product.description}</p>
                                        <p className="text-lg text-gray-600">Price: HKD ${product.price}</p>
                                        <p className="text-lg text-gray-600">Stock: {product.stock}</p>
                                    </div>
                                    <div className="flex-shrink-0 flex items-center">
                                        <button className="button mt-0" onClick={() => reduceItem(product.id)}>-</button>
                                        <span className="px-4 text-lg">{product.quantity}</span>
                                        <button className="button mt-0 mr-2" onClick={() => addItem(product.id)}>+</button>
                                        <button className="button mt-0 bg-red-500 hover:bg-red-700" onClick={() => removeItem(product.id)}>Remove</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Cart;