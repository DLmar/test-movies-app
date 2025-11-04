import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';

import { useDebounce, useMovies, useSearch } from '../hooks';
import { imageBase } from '../api/tmdb';

import { IMovie } from '../types/types';

import { MovieCard } from '../components';

const Home = () => {
    const { movies, toggleFavourite, removeMovie, addMovie } = useMovies();
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query);
    const { results, loading, open, setOpen, search } = useSearch();
    const location = useLocation();
    const isFavourites = location.pathname === '/favourites';

    const filtered = useMemo(() => {
        let list = movies;

        if (isFavourites) {
            list = list.filter((m) => m.isFavorite);
        }

        if (debouncedQuery) {
            list = list.filter((m) =>
                m.title.toLowerCase().includes(debouncedQuery.toLowerCase())
            );
        }

        return list;
    }, [movies, debouncedQuery, isFavourites]);

    const handleAdd = (item: any) => {
        const id = `tmdb-${item.id}`;
        if (movies.some((m) => m.id === id)) return alert('Already added');

        const movie: IMovie = {
            id,
            title: item.title,
            description: item.overview,
            rating: item.vote_average,
            releaseDate: item.release_date,
            posterPath: item.poster_path ?? '',
            actors: [],
            director: '',
            genre: String(item.genre_ids),
            isFavorite: false,
        };
        addMovie(movie);
        setOpen(false);
    };

    return (
        <>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                <TextField
                    fullWidth
                    placeholder="Search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <Button
                                    onClick={() => search(query)}
                                    startIcon={<SearchIcon />}
                                    disabled={loading}
                                >
                                    Search
                                </Button>
                            </InputAdornment>
                        ),
                    }}
                />

                <Button
                    onClick={() => {
                        setQuery('');
                    }}
                >
                    Clear
                </Button>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {filtered.length === 0 ? (
                <Typography>No movies found</Typography>
            ) : (
                <Grid container spacing={2}>
                    {filtered.map((m) => (
                        <Grid key={m.id} item xs={12} sm={6} md={4}>
                            <MovieCard
                                movie={m}
                                onToggleFav={toggleFavourite}
                                onDelete={removeMovie}
                            />
                        </Grid>
                    ))}
                </Grid>
            )}

            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="md"
            >
                <DialogTitle>Results</DialogTitle>
                <DialogContent>
                    <Stack spacing={2}>
                        {results.map((item) => (
                            <Box key={item.id} sx={{ display: 'flex', gap: 2 }}>
                                <img
                                    src={
                                        item.poster_path
                                            ? imageBase(
                                                  item.poster_path,
                                                  'w185'
                                              )
                                            : '/placeholder-poster.png'
                                    }
                                    style={{ width: 80 }}
                                    alt="poster_image"
                                />
                                <Box>
                                    <Typography>
                                        {item.title} ({item.release_date})
                                    </Typography>
                                    <Typography>{item.overview}</Typography>
                                </Box>
                                <Box ml="auto">
                                    <Button
                                        variant="contained"
                                        onClick={() => handleAdd(item)}
                                    >
                                        Add
                                    </Button>
                                </Box>
                            </Box>
                        ))}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Close</Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export { Home };
