import { React, useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../../components/shop/Nav';
import axios from 'axios';


const ProductDetails = () => {

    useEffect(() => {
        document.title = 'Product Details';
    }, []);


    const [product, setProduct] = useState([]);

    //get the product id from the url
    const { productId } = useParams();

    // get product from server
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/products/' + productId + '/')
            .then((response) => {
                setProduct(response.data);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, []);

    const [addedToCart, setAddedToCart] = useState(false);

    //add to cart function
    const addToCart = () => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const itemId = cart.findIndex(item => item.id === product.id);

        if (itemId > -1) {
            // add to existing item
            cart[itemId].quantity = cart[itemId].quantity + 1;
        } else {
            // add to cart
            cart.push({ ...product, quantity: 1 });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        // update state for show message
        setAddedToCart(true);

        // show message for 2s
        setTimeout(() => {
            setAddedToCart(false);
        }, 2000);
    }

    const formatDate = (date) => {
        const dayTemp = new Date(date);
        return dayTemp.toLocaleDateString();
    }

    return (
        <>
            <Navbar />
            <div className="container mx-auto page-content ">

                <Link to="/products" className="button">Back to Products</Link>

                {
                    product ? (
                        <div className="flex flex-col justify-center items-center">
                            <div className="product-card items-center justify-center h-3/4 lg:w-3/4 flex-shrink mt-4 flex flex-col justify-center">

                                {/* Product image */}
                                <div className="mt-5 flex justify-center">
                                    <img className="rounded w-auto h-96 object-contain" src={`data:image/jpeg;base64,${product.image_base64}`} alt={product.name} />
                                </div>

                                {/* product info */}
                                <div className="card-body w-3/4 flex flex-col justify-center p-4">
                                    <p className="card-title text-2xl font-bold text-left">{product.name}</p>
                                    <p className="card-text text-gray-700 text-left text-xl break-words">Category: {product.category}</p>
                                    <p className="card-text text-gray-700 text-left text-xl break-words">Added at: {formatDate(product.created_at)}</p>
                                    <p className="card-text text-gray-700 text-left text-xl break-words">Description: {product.description}</p>

                                    {/* stock */}
                                    <div className="mt-3 flex items-center justify-between">
                                        <span className={`text-lg ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                            {product.stock > 0 ? 'In Stock: ' + product.stock : 'Out of Stock'}
                                        </span>
                                        <span className="text-gray-900 font-bold text-xl">HKD ${product.price}</span>
                                    </div>

                                    {/* button to add to cart */}
                                    {product.stock > 0 && (
                                        <button onClick={addToCart} className="button bg-blue-500 mt-2">
                                            Add to Cart
                                        </button>
                                    )}

                                    {/* show message */}
                                    {addedToCart && (
                                        <div className="text-green-500 mt-2">
                                            Added to Cart!
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                    ) : (
                        <div className="text-center">
                            <h2 className="text-2xl font-bold">Product not found</h2>
                            <p className="text-gray-500">The product you are looking for does not exist.</p>
                        </div>
                    )
                }
            </div>
        </>
    );
}

export default ProductDetails;