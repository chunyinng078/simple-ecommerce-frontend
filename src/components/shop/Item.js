import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Item = (props) => {

    const [addedToCart, setAddedToCart] = useState(false);

    const addToCart = () => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const itemId = cart.findIndex(item => item.id === props.id);

        if (itemId > -1) {
            // update the quantity if the item already in cart
            cart[itemId].quantity = cart[itemId].quantity + 1;
        } else {
            // add 1 if the item is not in the cart
            cart.push({ ...props, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        // Update the added to cart state
        setAddedToCart(true);

        // show the message for 2s
        setTimeout(() => {
            setAddedToCart(false);
        }, 2000); 
    }

    const formatDate = (date) => {
        const dayTemp = new Date(date);
        return dayTemp.toLocaleDateString();
    }

    return (
        <div className="flex flex-wrap lg:-mx-4">
            <div className="my-4 mx-auto px-4 w-11/12">
                <div className="product-card  ">
                    <Link to={`/products/${props.id}`}>

                        <img alt={props.name} className="w-full h-64 object-contain rounded" src={`data:image/jpeg;base64,${props.image_base64}`} />
                        <h2 className="text-gray-900 font-bold text-2xl mb-2">{props.name}</h2>
                        <p className="text-gray-600 text-lg truncate ... break-words">Category: {props.category}</p>
                        <p className="text-gray-600 text-lg truncate ... break-words">Added at: {formatDate(props.created_at)}</p>
                        <p className="text-gray-600 text-lg truncate ... break-words">Description: {props.description}</p>
                        <div className="mt-3 flex items-center justify-between">
                            <span className={`text-lg ${props.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {props.stock > 0 ? 'In Stock: '+props.stock : 'Out of Stock'}
                            </span>
                            <span className="text-gray-900 font-bold text-xl">HKD ${props.price}</span>
                        </div>
                    </Link>
                    {/* show button if have stock*/}
                    {props.stock > 0 && (
                        <button onClick={addToCart} className="button bg-blue-500 mt-2">
                            Add to Cart
                        </button>
                    )}
                    {/* the message */}
                    {addedToCart && (
                        <div className="text-green-500 mt-2">
                            Added to Cart!
                        </div>
                    )}
                </div>
            </div>
        </div >

    );
}

export default Item;