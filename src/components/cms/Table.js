import React, { useEffect, useState } from 'react';
import { Table } from 'antd';
import axios from 'axios';
const DATA_LINK = {
  'products': 'http://127.0.0.1:8000/api/products/',
  'orders': 'http://127.0.0.1:8000/api/orders/',
  'users': 'http://127.0.0.1:8000/api/users/'
};

const DataTable = ({ type }) => {
  const handleEdit = (record) => {

    window.location.href = `/admin/${type}/${record.id}`;
    

  };
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
        const token = localStorage.getItem('token');
  
        try {
          document.title = 'View ' + type;
          
          const response = await axios.get(DATA_LINK[type], {headers:{
            "Authorization": "Token "+token,
          }});
          setData(response.data);
        } catch (error) {
          console.error('Error fetching data:', error);
        }
     
    };

    

    fetchData();
    console.log(data);

  }, []);

  const columns = type === 'products'
    ? [
        { title: 'Product Name', dataIndex: 'name', key: 'name' },
        { title: 'Product Description', dataIndex: 'description', key: 'description' },
        { title: 'Product Price', dataIndex: 'price', key: 'price' },
        { title: 'Product Stock', dataIndex: 'stock', key: 'stock' },
        { title: 'Product Category', dataIndex: 'category', key: 'category' },
        {
          title: 'Action',
          key: 'action',
          render: (text, record) => (
            <button className='text-red-500' onClick={() => handleEdit(record)}>Edit</button>
          ),
        },
      ]
    : type === 'users'
      ? [
         
          { title: 'Customer Name', dataIndex: 'first_name', key: 'first_name' },
          { title: 'Customer Last Name', dataIndex: 'last_name', key: 'last_name' },
          { title: 'Customer username', dataIndex: 'username', key: 'username' },
          { title: 'Customer Email', dataIndex: 'email', key: 'email' },
          { title: 'Account Status', dataIndex: 'status', key: 'is_active', render: (text, record) => (
              <select value={record.is_active} onChange={(e) => handleAccountStatusChange(record.id, e.target.value)}>
                <option value="true">enabled</option>
                <option value="false">disabled</option>
              </select>
            )},
        ]
      : type === 'orders'
        ? [
            { title: 'Order ID', dataIndex: 'id', key: 'id' },

            { title: 'Order Customer', dataIndex: 'customer', key: 'customer' },
            { title: 'Order Total', dataIndex: 'total_amount', key: 'amount'},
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
            { title: 'Order Status', dataIndex: 'status', key: 'status' ,render: (text, record) => (
              <select value={record.status} onChange={(e) => handleStatusChange(record.id, e.target.value)}>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">shipped</option>
                <option value="delivered">delivered</option>
                <option value="canceled">canceled</option>
              </select>
            )},
            { title: 'delivery Status', dataIndex: 'delivery_status', key: 'delivery_status', render: (text, record) => (
              <select value={record.delivery_status} onChange={(e) => handleDeliveryStatusChange(record.id, e.target.value)}>
                <option value="not_delivered">Not delivered</option>
                <option value="in_transit">in transit</option>
                <option value="delivered">Delivered</option>
              </select>
            )},
            
          ]
        : [];

  const handleStatusChange = async (orderId, status) => {
    let token = localStorage.getItem('token');
    try {
      await axios.patch('http://localhost:8000/api/orders/'+orderId+'/', { "status":status }, { headers: { 'Content-Type': 'application/json',"Authorization":"Token "+ token} });
      alert('Status updated successfully');
    } catch (error) {
      console.error('Error updating status:', error);
    }


    alert('Status updated successfully');
  };


  const handleDeliveryStatusChange = async (orderId, status) => {
    let token = localStorage.getItem('token');
    console.log('orderId:', orderId,status);
    try {
      await axios.patch('http://localhost:8000/api/orders/'+orderId+'/', { "delivery_status":status }, { headers: { 'Content-Type': 'application/json' , "Authorization":"Token "+token} });
      alert('Status updated successfully');

    } catch (error) {
      console.error('Error updating status:', error);
    }



  };

  
  const handleAccountStatusChange = async (userId, status) => {
    console.log('userId:', userId,status);
    const formdata = new FormData();
    formdata.append('is_active', status);

    try {
      let response =  axios.patch('http://localhost:8000/api/users/'+userId+'/', formdata);
      console.log('Account updated:', response);
      alert('Status updated successfully');

    } catch (error) {
      console.error('Error updating status:', error);
    }

    };
    console.log(data);


  return <Table columns={columns} dataSource={data} />;
};


export default DataTable;