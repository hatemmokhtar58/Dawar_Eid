const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
// Set to false when backend is running
export const IS_MOCK = false

const getHeaders = () => {
    const token = localStorage.getItem('token')
    return {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }
}

const handleResponse = async (res) => {
    if (res.status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/login'
        throw new Error('Unauthorized')
    }
    const data = await res.json()
    if (!res.ok) {
        const error = new Error(data.message || 'Request failed')
        error.response = { status: res.status, data }
        throw error
    }
    return { data }
}

const api = {
    get: (url, options = {}) => {
        const query = options.params
            ? '?' + new URLSearchParams(options.params).toString()
            : ''
        return fetch(`${BASE_URL}${url}${query}`, {
            method: 'GET',
            headers: getHeaders(),
        }).then(handleResponse)
    },

    post: (url, body = {}) =>
        fetch(`${BASE_URL}${url}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(body),
        }).then(handleResponse),

    put: (url, body = {}) =>
        fetch(`${BASE_URL}${url}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(body),
        }).then(handleResponse),

    delete: (url) =>
        fetch(`${BASE_URL}${url}`, {
            method: 'DELETE',
            headers: getHeaders(),
        }).then(handleResponse),
}

export default api
