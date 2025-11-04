import { useState } from 'react';
import { tmdb } from '../api/tmdb';

const useSearch = () => {
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const search = async (query: string) => {
        if (!query.trim()) return;
        setLoading(true);

        try {
            const res = await tmdb.get('/search/movie', { params: { query } });
            setResults(res.data.results ?? []);
            setOpen(true);
        } finally {
            setLoading(false);
        }
    };

    return { results, loading, open, setOpen, search };
};

export { useSearch };
