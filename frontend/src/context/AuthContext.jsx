import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (username, password) => {
        const response = await api.post('/auth/signin', { username, password });
        if (response.data.token) {
            localStorage.setItem('user', JSON.stringify(response.data));
            setUser(response.data);
        }
        return response.data;
    };

    const register = async (username, email, password) => {
        return await api.post('/auth/signup', { username, email, password });
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    const isAdmin = user?.roles?.some(r => r.name === 'ROLE_ADMIN' || r === 'ROLE_ADMIN');
    const isSeller = user?.roles?.some(r => r.name === 'ROLE_SELLER' || r.name === 'ROLE_ADMIN' || r === 'ROLE_SELLER' || r === 'ROLE_ADMIN');

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAdmin: !!isAdmin,
        isSeller: !!isSeller
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
