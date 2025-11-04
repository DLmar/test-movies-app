import { Movie } from '../types/types';

const KEY = 'my_movie_catalog_v1';

export function loadMovies(): Movie[] {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return [];
        return JSON.parse(raw) as Movie[];
    } catch (e) {
        console.error('Failed to load movies', e);
        return [];
    }
}

export function saveMovies(movies: Movie[]) {
    localStorage.setItem(KEY, JSON.stringify(movies));
}
