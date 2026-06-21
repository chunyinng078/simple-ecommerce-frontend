import axios from 'axios';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const SignupForm = (props) => {

    const [errorMessage, setErrorMessage] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {

        setErrorMessage('');
        setMessage('');

        e.preventDefault();

        // check if password and double check password are the same
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        if (password !== confirmPassword) {
            setErrorMessage('Password and password confirm are not the same');
            return;
        }

        // get username, password, email from form
        const firstname = document.getElementById('firstname').value;
        const lastname = document.getElementById('lastname').value;
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/', JSON.stringify({ first_name: firstname, last_name: lastname, username: username, password: password, email: email }),
                {
                    headers: { 'Content-Type': 'application/json' },
                }
            );
            setMessage('Sign up success, please go to login page to login');

            document.getElementById('submitButton').disabled = true;

        } catch (err) {
            if (err.response.status === 400) {
                setErrorMessage('No username or password');
            } else if (err.response.status === 409) {
                if (err.response.data.error === 'Username already exists') {
                    setErrorMessage('Username already exists');
                } else {
                    setErrorMessage('Email already exists');
                }
            } else {
                setErrorMessage('System error');
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-full max-w-xl">
                <form className="page-content px-10 pt-8 pb-10 mb-6" onSubmit={handleSubmit}>
                    <h1 className="text-center font-bold text-3xl">Sign Up</h1>
                    {
                        errorMessage
                            ? <p className="text-center text-red-500 text-xl">{errorMessage}</p>
                            : message && <p className="text-green-500 text-center text-xl">{message}</p>
                    }

                    <div className="mb-4">
                        {/* firstname */}
                        <label className="text-xl font-bold mb-2" htmlFor="firstname">First Name:</label>
                        <input type="text" id="firstname" name="firstname" placeholder="e.g, CHAN" required />

                        {/* lastname */}
                        <label className="text-xl font-bold mb-2" htmlFor="lastname">Last Name:</label>
                        <input type="text" id="lastname" name="lastname" placeholder="e.g, TAI MING" required />

                        {/* username */}
                        <label className="text-xl font-bold mb-2" htmlFor="username">
                            Username:
                        </label>
                        <input type="text" id="username" name="username" placeholder="e.g, shopping1234" required />

                        {/* password */}
                        <label className="text-xl font-bold mb-2" htmlFor="password">Password: </label>
                        <input type="password" id="password" name="password" placeholder="********" pattern="^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$" title="Password need to be at least 8 characters and include one number and one special character (!@#$%^&*)" required />
                        <label className="text-sm">Password need to be at least 8 characters and include one number and one special character (!@#$%^&*)</label>

                        {/* double check password */}
                        <label className="text-xl font-bold mb-2" htmlFor="confirmPassword">Confirm password:</label>

                        <input type="password" id="confirmPassword" name="confirmPassword" placeholder="********" required />

                        {/* email */}
                        <label className="text-xl font-bold mb-2" htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" placeholder="e.g, yourname@google.com" required />
                    </div>

                    <div className="flex items-center justify-between" >
                        <button id="submitButton" type="submit" className="button bg-blue-500">Sign Up</button>
                        <br />
                        {/* Button Link to login */}
                        <Link to="/login" className="button bg-gray-500 hover:bg-gray-700">Sign in</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default SignupForm;