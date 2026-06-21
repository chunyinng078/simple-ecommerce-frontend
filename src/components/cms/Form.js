import React, { useState,useEffect } from 'react';
import axios from 'axios';
import { redirect } from 'react-router-dom';
import { useHistory } from 'react-router-dom';

const ProductForm = (isEditing) => {
    const id = window.location.pathname.split('/').pop();
  

    const [msg, setMsg] = useState('');
    const [productData, setProductData] = useState({

        image_url: '',
        name: '',
        description: '',
        stock: '',
        is_updated_image: false,
        category: '',
        price: '',

    });


    const handleChange = (e) => {
        if (e.target.name === 'image_url') {

            setProductData({
                ...productData,
                image_url: e.target.files[0],
                is_updated_image: true,
              });
        } else {
          setProductData({
            ...productData,
            [e.target.name]: e.target.value,
          });
        }
      }

    useEffect(() => {
    
        const fetchData = async () => {
       
        if(id   != 'products'){
          try {
            const response = await axios.get('http://127.0.0.1:8000/api/products/'+ id+'/');
            setProductData(response.data);
            console.log(response.data);
 
          } catch (error) {
            console.error('Error fetching data:', error);
          }
          isEditing = false;
        }
        };
      
        if(isEditing){
          fetchData();

        }
      }, [isEditing, isNaN(id)]);

    const handleSubmit = (e) => {
       
        e.preventDefault();

        const formData = new FormData();
        for (let key in productData) {
            formData.append(key, productData[key]);
        }
        if(!productData.is_updated_image){
            formData.delete('image_url')
        }

        formData.delete('is_updated_image');
      
        const postData = async () => {
            try {

                if(id!="products"){
               
                    console.log(productData);
                    const response = await axios.patch('http://127.0.0.1:8000/api/products/'+id+'/', formData, {
                        headers: { 'Content-Type': 'multipart/form-data' }
                    });
                    
                    console.log('Post edited:', response.data);
                    console.log(postData.image_url);
                    setMsg('Product edited successfully');

                }else{
         
                    const response = await axios.post('http://127.0.0.1:8000/api/products/', formData, {
                        headers: { 'Content-Type': 'multipart/form-data' }
                    });
               
                    
                   setMsg('Product added successfully');
                    //set back the form to respone data
                    setProductData({
                        image_url: response.data.image_url,
                        name: response.data.name,
                        description: response.data.description,
                        stock: response.data.stock,
                        category: response.data.category,
                        price: response.data.price,

                    });
                
                }
         
    
                

            } catch (error) {
                setMsg('Error adding product');
                console.error('Error adding product:', error);
          
            }
            
            setProductData({
                image_url: '',
                name: '',
                description: '',
                stock: '',
                category: '',
                price: '',
            });
            
        };

        postData();
    };
   
    return (
        <div>
        <div class="pb-5">
            {id==="products" &&<h1 className="text-3xl font-semibold tracking-wide mt-6 mb-2">Add Product</h1>}
            {id!="products" &&<h1 className="text-3xl font-semibold tracking-wide mt-6 mb-2">Edit Product</h1>}
            <p className="text-gray-500">Add a new product to the store</p>
            {msg && <p className='text-red-500'>{msg}</p>}
        </div>
        <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
            <div>
                <label className="block text-sm font-medium text-gray-700">Product Name</label>
                <input type="text" name="name" value={productData.name} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Product Image</label>
                <input type="file" name="image_url" onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                {productData.image_url && <img width={100} height={100} src={`data:image/jpeg;base64,${productData.image_base64}`}  alt="product" />}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Product Description</label>
                <textarea name="description" value={productData.description} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Quantity</label>
                <input type="number" name="stock" value={productData.stock} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <input type="text" name="category" value={productData.category} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Price</label>
                <input type="number" name="price" value={productData.price} onChange={handleChange} className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
            </div>
            <div>
                <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Submit</button>
            </div>
        </form>
        </div>
    );

   
};






export default ProductForm;
