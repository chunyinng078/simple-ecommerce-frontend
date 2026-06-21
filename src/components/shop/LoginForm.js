
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import loginCheck from './LoginCheck';

import axios from 'axios';

const LoginForm = ({ props }) => {

    const navigate = useNavigate();

    if (loginCheck()) {
        navigate('/products');
    }

    const [errorMessage, setErrorMessage] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault(); // stop reset form

        // get credentials
        const username = e.target.username.value;
        const password = e.target.password.value;

        // request to server to login
        try {
            const response = await axios.post('http://127.0.0.1:8000/login/', JSON.stringify({ username: username, password: password }),
                {
                    headers: { 'Content-Type': 'application/json' },
                }
            );

            // console.log(response.data);
            // staff login
            if (response.data.is_staff === 'true' || response.data.is_staff === true || response.data.is_staff === '1' || response.data.is_staff === 1) {
                setErrorMessage('Staff login is not allowed here');
            } 
            else if (response.data.is_active === 'false' || response.data.is_active === false || response.data.is_active === '0' || response.data.is_active === 0) {
                setErrorMessage('User is deactivated');
            }
            else {
                // store login data to local
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user_id', response.data.user_id);
                localStorage.setItem('first_name', response.data.first_name);
                localStorage.setItem('last_name', response.last_name);
                localStorage.setItem('is_active', response.data.is_active);
                localStorage.setItem('is_staff', response.data.is_staff);

                // redirect to products page
                navigate('/products');
            }

        } catch (err) {
            if (err.response && err.response.status === 400) {
                setErrorMessage('Invalid username or password');
            }else {
                setErrorMessage('System error');
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-full max-w-xl">
                <form className="page-content px-10 pt-8 pb-10 mb-6" onSubmit={handleSubmit}>
                    <h1 className="text-center font-bold text-3xl">Login</h1>
                    {/* show message */}
                    {errorMessage && <p className="text-center text-red-500 text-xl">{errorMessage}</p>}
                    <div className="mb-4">
                        <label className="text-xl font-bold mb-2" htmlFor="username">
                            Username:
                        </label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            required
                            placeholder="Username" />
                    </div>
                    <div className="mb-6">
                        <label className="text-xl font-bold mb-2" htmlFor="password">
                            Password:
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            placeholder="********" />
                    </div>
                    <div className="flex items-center justify-between">
                        <button className="button bg-blue-500" type="submit">
                            Sign In
                        </button>
                        <br />
                        <Link to="/signup" className="button bg-gray-500 hover:bg-gray-700">Sign up</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default LoginForm;