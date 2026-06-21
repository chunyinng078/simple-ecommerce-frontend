import React from 'react';
import { useState, useEffect } from 'react';
import Item from '../../components/shop/Item';
import Nav from '../../components/shop/Nav';
import axios from 'axios';

const Products = () => {

    useEffect(() => {
        document.title = 'Products';
    }, []);

    // all products
    const [allProducts, setAllProducts] = useState([]);

    // filtered products
    const [filteredProducts, setfilteredProducts] = useState([]);

    // request all products from server
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/products/')
            .then((response) => {
                setAllProducts(response.data);
                setfilteredProducts(response.data);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, []);


    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage, setProdcutsPerPage] = useState(9);

    const changePage = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // calculate total pages
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    // pagination controls
    const pagePagination = () => {
        const pages = [];
        for (let i = 1; i <= totalPages; i++) {
            pages.push(
                <button
                    key={i}
                    className={` ${currentPage === i ? 'active button rounded-full bg-blue-500 mx-2 my-2 px-2 py-2' : 'rounded-full button bg-blue-300 mx-2 my-2 px-2 py-2'}`}
                    onClick={() => changePage(i)}
                >
                    {i}
                </button>
            );
        }
        return pages;
    };

    // filter products
    const filterProducts = (e) => {
        e.preventDefault();

        // get form
        const nameInput = e.target.name.value.trim();
        const priceFromInput = e.target.priceFrom.value.trim();
        const priceToInput = e.target.priceTo.value.trim();
        const categoryInput = e.target.category.value;
        const stockInput = e.target.stock.value;

        // filter products
        let priceFrom = priceFromInput ? parseInt(priceFromInput, 10) : 0;
        let priceTo = priceToInput ? parseInt(priceToInput, 10) : Infinity;
        let category = categoryInput;
        let stock = stockInput;

        const filteredProducts = allProducts.filter((product) => {
            // name match
            const nameMatch = product.name.toLowerCase().includes(nameInput.toLowerCase());
            // price match
            const priceMatch = product.price >= priceFrom && product.price <= priceTo;
            // category match
            const categoryMatch = category === 'all' || product.category === category;
            // stock match
            const stockMatch = stock === 'all' || (stock === '1' ? product.stock > 0 : product.stock === 0);
            return nameMatch && priceMatch && categoryMatch && stockMatch;
        });

        // sort products
        const sortInput = e.target.sort.value;
        if (sortInput === 'none') {
            setfilteredProducts(filteredProducts);
        }
        else if (sortInput === 'cheapest') {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortInput === 'costliest') {
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if (sortInput === 'oldest') {
            filteredProducts.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
        } else if (sortInput === 'newest') {
            filteredProducts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        }

        setfilteredProducts(filteredProducts);
        setCurrentPage(1); // reset page after filtering
    };

    const reset = () => {
        setfilteredProducts(allProducts);
        setCurrentPage(1);

        document.querySelector('form').reset();
    };


    // Calculate the index range of the products that should be displayed on the current page
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    // get products for the page
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    return (

        <>
            <Nav />
            <div className="container mx-auto page-content">

                <div className="flex justify-center">
                    <p className="title">Products</p>
                </div>

                <div className="flex justify-center">
                    <p className="title-2">Welcome to "The Shop"! Here sell everything you want!</p>
                </div>

                <div className="flex justify-center">

                    {/* filter form */}
                    <form className="w-3/4 mt-5" onSubmit={filterProducts}>
                        <p className="title-2">Products Search</p>

                        <label htmlFor="name">Search by name:</label>
                        <input type="text" name="name" placeholder="Search by name" />

                        <label htmlFor="priceFrom">Price larger than:</label>
                        <input type="number" min="0" name="priceFrom" placeholder="Price (HKD)" />
                        <label htmlFor="priceTo">Price lower than:</label>
                        <input type="number" min="0" name="priceTo" placeholder="Price (HKD)" />

                        <div className="flex flex-col gap-0 my-3 sm:flex-row sm:flex-wrap sm:gap-4 w-full">
                            <div className="flex-1">
                                <label htmlFor="category">Category:</label>
                                <select name="category" className="w-full">
                                    <option  value="all">All</option>
                                    {[...new Set(allProducts.map(product => product.category))].map((category, index) => (
                                        <option key={index} value={category}>{category}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-1">
                                <label htmlFor="stock">Stock:</label>
                                <select className="w-full" name="stock">
                                    <option value="all">All</option>
                                    <option value="1">In Stock</option>
                                    <option value="0">Out of Stock</option>
                                </select>
                            </div>
                            <div className="flex-1">
                                <label htmlFor="sort">Sort:</label>
                                <select className="w-full" name="sort">
                                    <option value="none">None</option>
                                    <option value="cheapest">Cheapest</option>
                                    <option value="costliest">Costliest</option>
                                    <option value="oldest">Oldest</option>
                                    <option value="newest">Newest</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className="ml-2 mt-0 button bg-blue-500">Search</button>
                        <button onClick={reset} type="button" className="ml-2 mt-0 button bg-red-500 hover:bg-red-700">Reset</button>
                    </form>
                </div>

                {/* list product */}
                {currentProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
                        {currentProducts.map((product) => (
                            <Item key={product.id} {...product} />
                        ))}
                    </div>

                ) : (
                    <div className="flex justify-center w-full my-5 text-3xl">No products found.</div>

                )}
                <div className="pagination flex justify-center">
                    {pagePagination()}
                </div>
            </div>
        </>
    );
}

export default Products;