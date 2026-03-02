import axios from 'axios';

const API = axios.create({
    baseURL: 'https://mathesh-m.onrender.com/api',
});

export default API;