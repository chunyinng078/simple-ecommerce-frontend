import React from 'react';
import Nav from '../../components/shop/Nav';
import { Button, Checkbox, Form, Input,Alert } from 'antd';
import { useEffect } from 'react';
import axios from 'axios';



const Password = () => {
    
    let success = false;
    useEffect(() => {
        document.title = "Edit Password";
    }, []);


    const onFinish =  (values) => {
            try {
                console.log('Form values:', values);
      
                let userId = localStorage.getItem('user_id');
                const forData = new FormData();
                forData.append('password', values.password);
                
                const response =  axios.patch('http://127.0.0.1:8000/api/users/'+userId+"/", forData);
                alert('Account updated:', response.data);
                

                success = true;


                
            } catch (error) {
                console.error('Error updating account:', error);
       
            }
        };
    

    return (
        <div>
            <div className='sticky'>
                <Nav />
            </div>


            <div className="container mx-auto page-content">
                
                <div className=" justify-center items-center" id="accordion-collapse" data-accordion="collapse" >
                    <div>
                        <h1 className="text-center font-bold text-3xl">Edit Password</h1>
                        
                        <div className="flex justify-center items-center w-full">
                            <Form name="accountForm" onFinish={onFinish} className="max-w-sm mx-auto">
                           
                                <Form.Item name="password" label="new password" rules={[{ required: true, message: 'Please enter your password' }]} className="">
                                    <Input.Password />
                                </Form.Item>
                                <Form.Item name="cn_password" label="confirm new password"
                                 rules={[
                                    {
                                      required: true,
                                    },
                                    ({ getFieldValue }) => ({
                                      validator(_, value) {
                                        if (!value || getFieldValue('password') === value) {
                                          return Promise.resolve();
                                        }
                                        return Promise.reject(new Error('The new password that you entered do not match!'));
                                      },
                                    }),
                                  ]}
                                 className="">
                                    <Input.Password />
                                </Form.Item>
                              
                                
                                    <Button className='bg-blue-500' htmlType='submit'>Submit</Button>
                                
                                <a className="text-center text-blue-600"  href='/account'> click here to edit email</a>
                            </Form>
                            
                        </div>
                        
                    </div>
               
                </div>
            </div>
        </div>
    );

    };

export default Password;