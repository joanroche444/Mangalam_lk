import { useState } from "react";
import { useAuthContext } from './useAuthContext';
import { BASE_URL } from '../utils/apiPaths';

export const useSignup = () => {
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const { dispatch } = useAuthContext();

    const signup = async (formData) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(`${BASE_URL}/api/user/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const json = await response.json();

            if (!response.ok) {
                throw new Error(json.error || 'Registration failed');
            }

            const userData = {
                ...json.user,
                token: json.token
            };

            localStorage.setItem('user', JSON.stringify(userData));
            dispatch({ type: 'LOGIN', payload: userData });

            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setIsLoading(false);
        }
    };

    return { signup, isLoading, error };
};
