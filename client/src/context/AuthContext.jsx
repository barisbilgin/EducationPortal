import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if token exists
        const token = localStorage.getItem('token');
        const expiration = localStorage.getItem('tokenExpiration');

        if (token && expiration) {
            if (new Date(expiration) > new Date()) {
                // Token valid - ideally we would fetch user profile here
                // For now, we'll decode the token or just set a dummy user state until we have a proper /me endpoint
                setUser({ email: 'user@example.com' });
            } else {
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const data = await api.post('/auth/login', { email, password });

            if (data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('tokenExpiration', data.expiration);
                setUser({ email }); // Ideally decode token to get roles
                return true;
            }
            return false;
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('tokenExpiration');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
