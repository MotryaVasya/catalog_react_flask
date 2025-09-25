import React, { useState, createContext, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext()

const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context){
        throw new Error('must use AuthProvider')
    }
    return context;
};

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [token, setToken] = useState(localStorage.getItem('token'))
}

useEffect(()=> {
    const checkAuth = async () => {
        if (token){
            try{
                const response = await axios.get(`http://localhost:5000/api/profile`)
                setUser(response.data.user)
            }
            catch (error){
                console.log('auth failed', error);
                logout();
            }
        }
        setLoading(false);
    };
    checkAuth()
}, [token]);

const login => async (email, password) => {
    try{
        const response = await axios.post(`http://localhost:5000/api/login`, {
            email, password
        });
        const { access_token, user } = response.data;
        setToken(access_token);
        setUser(user);
        return {'success':: true}
    }
    catch (error){
        return {
            'success': false,
            'error': 'error autorization'
        };
    }
};
