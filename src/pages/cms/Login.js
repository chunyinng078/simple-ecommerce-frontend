import { useState ,useEffect } from 'react';
import CMSLoginForm from '../../components/cms/LoginForm';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Make sure to install this package

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [errMsg, setErrMsg] = useState('');
    useEffect(() => {
        document.title = 'admin login';
    }, []);
    const handleSubmit = async (event) => {
        event.preventDefault();
        const username = event.target.elements.username.value;
        const password = event.target.elements.password.value;
        try {

            
            const response = await axios.post('http://127.0.0.1:8000/login/', JSON.stringify({ username: username, password: password}),

            {
                headers: { 'Content-Type': 'application/json' },
            }
        );
                console.log(response);
                //check response code and redirect to dashboard
            if (response.status === 200) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user_id', response.data.user_id);

                // Handle login success (e.g., save to local storage)
               
               
            } else {
                // Handle login failure (e.g., show an error message)
                
                setErrMsg("Invalid username or password");
            }
        } catch (error) {
            // Handle request failure (e.g., show an error message)
            console.error('Request failed', error);
            setErrMsg("Invalid username or password")
        }
        if(localStorage.getItem('user_id') != null){
        const response = await axios.get('http://127.0.0.1:8000/api/users/'+localStorage.getItem('user_id')+ '/');
                
        if(response.data.is_staff === 'true' || response.data.is_staff === true || response.data.is_staff === '1' || response.data.is_staff === 1){
            
            navigate('/admin/products');
        }else{
            setErrMsg("You are not authorized to access this page.");
        }
    }else{
        setErrMsg("Invalid user name or password.");
    
    }
    };

    return (
        <div>
            <CMSLoginForm errMsg={errMsg} handleSubmit={handleSubmit} onSubmit={handleSubmit} setUsername={setUsername} setPassword={setPassword} onPasswordChange={setPassword} />
        </div>
    );
}
