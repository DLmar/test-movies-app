import { useEffect, useState } from 'react';
import { IMovie } from '../types/types';
import { loadMovies, saveMovies } from '../utils/storage';

const useMovies = () => {
    const [movies, setMovies] = useState<IMovie[]>(() => loadMovies());

    useEffect(() => {
        saveMovies(movies);
    }, [movies]);

    const toggleFavourite = (id: string) =>
        setMovies((prev) =>
            prev.map((m) =>
                m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
            )
        );

    const removeMovie = (id: string) =>
        setMovies((prev) => prev.filter((m) => m.id !== id));

    const addMovie = (movie: IMovie) => setMovies((prev) => [movie, ...prev]);

    return { movies, toggleFavourite, removeMovie, addMovie };
};

export { useMovies };
