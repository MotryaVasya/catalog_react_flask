import React, {useState, } from 'react';
impost {useAuth} from './AuthContext';
import {useNavigate, Link} from 'react-router-dom';

const Register  = () =>{
    const [fromData, setFromData] = useState({
        email: '',
        password: '',
        first_name: '',
        last_name: '',
        phone: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false)

    const (register) =  useAuth();
    const (navigate) = useNavigate();

    const handleChange = (e) => {
        setFromData({
            ...fromData, [e.target.name]: e.target.value
        })
    }
}