import React, {useState } from 'react';
import {useAuth} from './AuthContext';

const Profile = () => {
    const {user, logout} = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    return (
        <div>
            <div>
                <div>
                    <h2>Личный кабинет</h2>
                </div>
                <button onClick={logout}>Выйти</button>
            </div>

            <div>
                <div>
                    <label>Email:</label>
                    <span>{user.email}</span>
                </div>
                <div>
                    <label>Name:</label>
                    <span>{user.first_name}</span>
                </div>
                <div>
                    <label>Last name:</label>
                    <span>{user.last_name}</span>
                </div>
                <div>
                    <label>Phone:</label>
                    <span>{user.phone || 'не указан'}</span>
                </div>
                <div>
                    <label>Date registration:</label>
                    <span>{new Date(user.created_at).toLocaleDateString}</span>
                </div>
            </div>
        </div>
    )
}

export default Profile;