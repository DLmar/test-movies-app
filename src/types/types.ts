export type IMovie = {
    id: string;
    title: string;
    description?: string;
    rating?: number;
    releaseDate?: string;
    posterPath?: string;
    actors?: string[];
    director?: string;
    genre?: string;
    isFavorite?: boolean;
};
