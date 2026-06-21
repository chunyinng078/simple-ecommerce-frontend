import React, { useEffect } from 'react';
import Nav from '../../components/shop/Nav';
import { useState } from 'react';
import { Table } from 'antd';
import { Link } from 'react-router-dom';

import loginCheck from '../../components/shop/LoginCheck';
 const contentStyle = {
  height: '160px',
  color: '#fff',
  lineHeight: '160px',
  textAlign: 'center',
  background: '#364d79',
  width: '100%',
  margin: '0 auto',
 };

const TrackOrder = () => {
  useEffect(() => {
    document.title = 'Trace orders';
}, []);

       const [data , setData] = useState([]);

       const columns = [
        {
          title: 'id',
          dataIndex: 'id',
          key: 'id',
        },
        {
          title: 'amount',
          dataIndex: 'total_amount',
          key: 'amount',
        },
        {title :"order products", dataIndex: 'products', key: 'products' ,
        render: products => (
            <ul>
              {products.map((product, index) => (
                <li key={index}>
                  Product Name: {product.product_details.name}, Quantity: {product.quantity}
                </li>
              ))}
            </ul>
          ),
        },
        {
          title: 'status',
          dataIndex: 'status',
          key: 'status',
        },
        {
          title: 'delivery_status',
          dataIndex: 'delivery_status',
          key: 'delivery_status',
        },
    ];

    useEffect(() => {
        const fetchData = async () => {
          if(localStorage.getItem('token') != null){
            const response = await fetch('http://127.0.0.1:8000/api/orders/getOrderByCustomer/'+localStorage.getItem('user_id')+'/', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Token '+localStorage.getItem('token'),
                }
            });
            setData(await response.json());
      
            
        }
        }
        fetchData();
    }, []);
console.log(data);

    return (
        <div>
           <div>
            <Nav className="sticky"></Nav>
           </div>
           <div   className="container mx-auto page-content">
            {loginCheck() ? (
              
            <div className='mt-10px'>

            <Table columns={columns} dataSource={data} />
            </div>
            ):(
          
                <div className="flex items-center justify-center my-5 text-2xl ">Please <Link to="/login" className="button bg-blue-500 mt-0">Login</Link> to see yours orders</div>
            )}
           </div>
        </div>
    );
};

export default TrackOrder;