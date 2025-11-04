import axios from 'axios';

const BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_API_KEY;

export const tmdb = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
        language: 'en-US',
    },
});

export const imageBase = (path: string | null, size = 'w500') =>
    path
        ? `https://image.tmdb.org/t/p/${size}${path}`
        : '/placeholder-poster.png';
