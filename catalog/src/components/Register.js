import React, {useState, } from 'react';
import {useAuth} from './AuthContext';
import {useNavigate, Link} from 'react-router-dom';

const Register  = () =>{
    const [formData, setformData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        first_name: '',
        last_name: '',
        phone: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false)

    const [register] =  useAuth();
    const [navigate] = useNavigate();

    const handleChange = (e) => {
        setformData({
            ...formData, [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('');
        setLoading(true);
        if (formData.password !== formData.confirmPassword){
            setError('passwords dont match');
            setLoading(false);
            return;
        }
        const result = await register(formData);
        if (result.success){
            navigate('/profile');
        }else{
            setError(result.error);
        }
        setLoading(false);
    };
    
    return (
        <div>
            <h2>Register</h2>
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
                
                <div>
                    <input 
                        type="confirmPassword" 
                        name="confirmPassword" 
                        placeholder="Confirm password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required

                    />
                </div>

                <div>
                    <input 
                        type="text" 
                        name="first_name" 
                        placeholder="First Name"
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                    />
                </div>
                
                <div>
                    <input 
                        type="text" 
                        name="last_name" 
                        placeholder="Last Name"
                        value={formData.last_name}
                        onChange={handleChange}
                        required

                    />
                </div>
                
                <div>
                    <input 
                        type="text" 
                        name="phone" 
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required

                    />
                </div>
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                </button>
            </form>
        
            <div>
                <Link to="/login">Войти</Link>
            </div>
        </div>
    )
};

export default Register;