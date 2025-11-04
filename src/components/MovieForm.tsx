import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Button from '@mui/material/Button';

import { loadMovies, saveMovies } from '../utils/storage';
import { IMovie } from '../types/types';

const MovieForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movies, setMovies] = useState<IMovie[]>(() => loadMovies());
    const [form, setForm] = useState<Partial<IMovie>>({
        title: '',
        description: '',
        rating: undefined,
    });

    useEffect(() => {
        if (id) {
            const found = movies.find((m) => m.id === id);
            if (found) setForm(found);
        }
    }, [id]);

    const handleChange = <K extends keyof IMovie>(
        key: K,
        value: IMovie[K] | undefined
    ) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const handleSave = (e?: React.FormEvent) => {
        e?.preventDefault();
        const clean: IMovie = {
            id: id ?? uuidv4(),
            title: form.title?.trim() ?? 'Untitled',
            description: form.description ?? '',
            rating: form.rating ?? 0,
            releaseDate: form.releaseDate ?? '',
            posterPath: form.posterPath ?? '',
            actors: form.actors ?? [],
            director: form.director ?? '',
            genre: form.genre ?? '',
            isFavorite: form.isFavorite ?? false,
        };

        let next: IMovie[];
        if (id) {
            next = movies.map((m) => (m.id === id ? clean : m));
        } else {
            next = [clean, ...movies];
        }
        setMovies(next);
        saveMovies(next);
        navigate('/');
    };

    return (
        <Box
            component="form"
            onSubmit={handleSave}
            sx={{ maxWidth: 800, mx: 'auto', display: 'grid', gap: 2 }}
        >
            <Typography variant="h5">
                {id ? 'Edit movie' : 'Add new movie'}
            </Typography>
            <TextField
                label="Title"
                value={form.title ?? ''}
                onChange={(e) => handleChange('title', e.target.value)}
                required
            />
            <TextField
                label="Description"
                value={form.description ?? ''}
                onChange={(e) => handleChange('description', e.target.value)}
                multiline
                minRows={3}
            />
            <TextField
                label="Rating"
                type="number"
                inputProps={{ min: 0, max: 10, step: 0.1 }}
                value={form.rating ?? ''}
                onChange={(e) =>
                    handleChange(
                        'rating',
                        e.target.value ? Number(e.target.value) : undefined
                    )
                }
            />
            <TextField
                label="Release date"
                placeholder="YYYY-MM-DD"
                value={form.releaseDate ?? ''}
                onChange={(e) => handleChange('releaseDate', e.target.value)}
            />
            <TextField
                label="Poster URL or TMDB path (e.g. /kqjL17yufvn9OVLyXYpvtyrFfak.jpg)"
                value={form.posterPath ?? ''}
                onChange={(e) => handleChange('posterPath', e.target.value)}
            />
            <TextField
                label="Actors (comma separated)"
                value={(form.actors ?? []).join(', ')}
                onChange={(e) =>
                    handleChange(
                        'actors',
                        e.target.value.split(',').map((s) => s.trim())
                    )
                }
            />
            <TextField
                label="Director"
                value={form.director ?? ''}
                onChange={(e) => handleChange('director', e.target.value)}
            />
            <TextField
                label="Genre"
                value={form.genre ?? ''}
                onChange={(e) => handleChange('genre', e.target.value)}
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
                <Button type="submit" variant="contained">
                    Save
                </Button>
                <Button variant="outlined" onClick={() => navigate('/')}>
                    Cancel
                </Button>
            </Box>
        </Box>
    );
};

export { MovieForm };
