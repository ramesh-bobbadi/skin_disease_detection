import axios from 'axios';

const baseURL = '/api/';
const instance = axios.create({
    baseURL: baseURL,
    timeout: 5000,
    headers: {
        'content-type': 'application/json',
        accept: 'application/json',
    },
});

export default instance;