export const API_BASE = 'https://api.freeapi.app/api/v1/users';

export const apiRequest = async (endpoint, options = {}, onLoading) => {
    if (onLoading) onLoading(true);
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Something went wrong');
        return data;
    } finally {
        if (onLoading) onLoading(false);
    }
};

export const registerUser = async (userData, onLoading) => {
    return await apiRequest('/register', {
        method: 'POST',
        body: JSON.stringify(userData)
    }, onLoading);
};

export const loginUser = async (credentials, onLoading) => {
    const data = await apiRequest('/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
    }, onLoading);
    localStorage.setItem('accessToken', data.data.accessToken);
    return data.data.user;
};

export const logoutUser = async (onLoading) => {
    const token = localStorage.getItem('accessToken');
    try {
        await apiRequest('/logout', { 
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }, onLoading);
    } catch (e) {
        
    }
    localStorage.removeItem('accessToken');
};

export const getCurrentUser = async (onLoading) => {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;
    
    try {
        const data = await apiRequest('/current-user', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }, onLoading);
        return data.data;
    } catch (error) {
        localStorage.removeItem('accessToken');
        return null;
    }
};
