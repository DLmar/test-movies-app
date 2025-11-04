import React from 'react';
import { Link } from 'react-router-dom';

import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';

import { imageBase } from '../api/tmdb';

import { IMovie } from '../types/types';

import Button from '@mui/material/Button';
import StarIcon from '@mui/icons-material/Star';

type Props = {
    movie: IMovie;
    onToggleFav?: (id: string) => void;
    onDelete?: (id: string) => void;
};

const MovieCard = ({ movie, onToggleFav, onDelete }: Props) => {
    return (
        <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <CardMedia
                component="img"
                height="300"
                image={
                    movie.posterPath?.startsWith('/https')
                        ? movie.posterPath
                        : movie.posterPath?.startsWith('/')
                          ? imageBase(movie.posterPath)
                          : (movie.posterPath ?? '/placeholder-poster.png')
                }
                alt={movie.title}
            />
            <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                    {movie.title}
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <StarIcon fontSize="small" />
                    <Typography variant="body2">
                        {movie.rating ?? '—'}
                    </Typography>
                    <Typography variant="body2" sx={{ ml: 'auto' }}>
                        {movie.releaseDate}
                    </Typography>
                </Box>
            </CardContent>
            <CardActions>
                <Button size="small" component={Link} to={`/movie/${movie.id}`}>
                    Details
                </Button>
                <Button size="small" component={Link} to={`/edit/${movie.id}`}>
                    Edit
                </Button>
                <Button size="small" onClick={() => onToggleFav?.(movie.id)}>
                    {movie.isFavorite ? 'Unfavorite' : 'Favorite'}
                </Button>
                <Button
                    size="small"
                    color="error"
                    onClick={() => onDelete?.(movie.id)}
                >
                    Delete
                </Button>
            </CardActions>
        </Card>
    );
};

export { MovieCard };
