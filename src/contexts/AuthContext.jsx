import React, { createContext, useContext, useState, useEffect } from 'react';

import { message } from 'antd';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        const initializeAuth = async () => {
            if (token) {
                try {
                    const userData = await authService.getProfile();
                    setUser(userData);
                } catch (error) {
                    console.error('Failed to get user profile:', error);
                    localStorage.removeItem('token');
                    setToken(null);
                }
            }
            setLoading(false);
        };

        initializeAuth();
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await authService.login(email, password);
            const { token: newToken, user: userData } = response;

            localStorage.setItem('token', newToken);
            setToken(newToken);
            setUser(userData);

            message.success('Login successful!');
            return { success: true };
        } catch (error) {
            message.error(error.response?.data?.message || 'Login failed');
            return { success: false, error: error.response?.data?.message };
        }
    };

    const register = async (username, email, password) => {
        try {
            const response = await authService.register(username, email, password);
            const { token: newToken, user: userData } = response;

            localStorage.setItem('token', newToken);
            setToken(newToken);
            setUser(userData);

            message.success('Registration successful!');
            return { success: true };
        } catch (error) {
            message.error(error.response?.data?.message || 'Registration failed');
            return { success: false, error: error.response?.data?.message };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        message.success('Logged out successfully');
    };

    const value = {
        user,
        token,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!token
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}; 