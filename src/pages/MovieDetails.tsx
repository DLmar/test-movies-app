import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { IMovie } from '../types/types';

import { loadMovies, saveMovies } from '../utils/storage';
import { tmdb, imageBase } from '../api/tmdb';

const MovieDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const localMovie = loadMovies().find((m) => m.id === id);
    const [movieDetails, setMovieDetails] = useState<any | null>(null);

    useEffect(() => {
        if (id?.startsWith('tmdb-')) {
            const tmdbId = id.replace('tmdb-', '');
            tmdb.get(`/movie/${tmdbId}`, {
                params: { append_to_response: 'credits' },
            })
                .then((res) => setMovieDetails(res.data))
                .catch(console.error);
        }
    }, [id]);

    const handleToggleFavorite = () => {
        const storedMovies = loadMovies();
        const updatedMovies = storedMovies.map((m) =>
            m.id === id ? { ...m, isFavorite: !m.isFavorite } : m
        );

        saveMovies(updatedMovies);
        navigate('/');
    };

    if (!localMovie && !setMovieDetails) {
        return <Typography>Movie not found</Typography>;
    }

    const movie: IMovie = localMovie ?? {
        id: id ?? 'unknown',
        title: movieDetails?.title ?? 'Untitled',
        description: movieDetails?.overview ?? '',
        posterPath: movieDetails?.poster_path ?? '',
        releaseDate: movieDetails?.release_date ?? '',
        rating: movieDetails?.vote_average ?? 0,
        actors:
            movieDetails?.credits?.cast?.slice(0, 6).map((c: any) => c.name) ??
            [],
        director:
            (movieDetails?.credits?.crew ?? []).find(
                (c: any) => c.job === 'Director'
            )?.name ?? '',
        genre: (movieDetails?.genres ?? []).map((g: any) => g.name).join(', '),
        isFavorite: movieDetails?.isFavorite ?? false,
    };

    return (
        <Box
            sx={{
                display: 'grid',
                gap: 2,
                gridTemplateColumns: { xs: '1fr', md: '300px 1fr' },
            }}
        >
            <Box>
                <img
                    src={
                        movie.posterPath
                            ? imageBase(movie.posterPath)
                            : '/placeholder-poster.png'
                    }
                    alt={movie.title}
                    style={{ width: '100%', borderRadius: 8 }}
                />
            </Box>

            <Box>
                <Typography variant="h4">{movie.title}</Typography>
                <Typography variant="subtitle1">
                    {movie.releaseDate} — Rating: {movie.rating}
                </Typography>

                <Typography variant="body1" sx={{ mt: 2 }}>
                    {movie.description}
                </Typography>

                <Typography variant="h6" sx={{ mt: 2 }}>
                    Cast
                </Typography>
                <Typography>{movie.actors?.join(', ')}</Typography>

                <Typography variant="h6" sx={{ mt: 2 }}>
                    Director
                </Typography>
                <Typography>{movie.director}</Typography>

                <Typography variant="h6" sx={{ mt: 2 }}>
                    Genres
                </Typography>
                <Typography>{movie.genre}</Typography>

                <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                    <Button variant="contained" onClick={handleToggleFavorite}>
                        {movie.isFavorite ? 'Unfavorite' : 'Add to favourites'}
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={() => navigate(`/edit/${movie.id}`)}
                    >
                        Edit
                    </Button>
                    <Button onClick={() => navigate('/')}>Back</Button>
                </Box>
            </Box>
        </Box>
    );
};

export { MovieDetails };
