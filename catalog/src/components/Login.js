import React, {useState } from 'react';
import {useAuth} from './AuthContext';
import {useNavigate, Link} from 'react-router-dom';

const Login = () =>{
    const [formData, setformData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false)

    const {login} =  useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setformData({
            ...formData, [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await login(formData);
        if (result.success){
            navigate('/profile');
        }else{
            setError(result.error);
        }
        setLoading(false);
    };
    
    return (
        <div>
            <h2>Login</h2>
            {error && <div>{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div>
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                <div>
                    <input 
                        type="password" 
                        name="password" 
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Loging...' : 'Login'}
                </button>
                
                <div>
                    <Link to="/register">Разегестрироваться</Link>
                </div>
            </form>
        </div>
    )
}

export default Login;