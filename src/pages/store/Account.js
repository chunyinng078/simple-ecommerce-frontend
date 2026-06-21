import React from 'react';
import Nav from '../../components/shop/Nav';
import { Button, Checkbox, Form, Input, Alert } from 'antd';
import { Link } from 'react-router-dom';
import axios from 'axios';
import loginCheck from '../../components/shop/LoginCheck';
import { useEffect } from 'react';


const Account = () => {
    let success = false;
    useEffect(() => {
        document.title = "Account";
    }, []);
    const onFinish = (values) => {
       let formdata = new FormData();
       formdata.append('email', values.email);
        
        let respone = axios.patch('http://127.0.0.1:8000/api/users/'+localStorage.getItem('user_id')+"/", formdata)
        .then(response => {
            success= true;
        })
        console.log('Success:', respone);
        alert('Email updated');
      };
      const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
      };


    return (
        <div>
            <div className='sticky'>
                <Nav />
            </div>

            <div className="container mx-auto page-content">
                
                <div className=" justify-center items-center" id="accordion-collapse" data-accordion="collapse" >
                    {loginCheck() ? (
                        <div>
                            <h1 className="text-center font-bold text-3xl">Edit Email</h1>
                            <div className="flex justify-center items-center w-full">
                                <Form name="accountForm" onFinish={onFinish} className="max-w-sm mx-auto">
                                    <Form.Item name="email"  label="Your email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]} >
                                        <Input placeholder="YourNewEmail@gmail.com" />
                                    </Form.Item>
                             

                                   
                                        <Button  htmlType="submit">Submit</Button>
                                    
                                    <a className="text-center text-blue-600" href='/account/password'> click here to edit password</a>
                                </Form>

                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center my-5 text-2xl ">Please <Link to="/login" className="button bg-blue-500 mt-0">Login</Link> to see account</div>
                    )}

                </div>
            </div>
        </div>
    );

};

export default Account;