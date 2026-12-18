import './MoviePage.css';
import { useState } from "react";
import type { Movie } from "../../interfaces.ts";
import MovieForm from "../../components/MovieForm/MovieForm.tsx";
import MovieItem from "../../components/MovieItem/MovieItem.tsx";

const MoviePage = () => {
    const [movies, setMovies] = useState<Movie[]>([]);

    const addMovie = (name: string) => {
        const newMovie: Movie = {
            id: String(Math.random()),
            name,
        };
        setMovies(prev => [...prev, newMovie]);
    };

    const editMovie = (id: string, newName: string) => {
        setMovies(prev =>
            prev.map(movie =>
                movie.id === id ? { ...movie, name: newName } : movie
            )
        );
    };

    const deleteMovie = (id: string) => {
        setMovies(prev => prev.filter(movie => movie.id !== id));
    };

    return (
        <div className="MoviePage">
            <MovieForm onAdd={addMovie} />

            <p className="MovieListTitle">To watch list:</p>

            <div className="MovieList">
                {movies.map(movie => (
                    <MovieItem
                        key={movie.id}
                        movie={movie}
                        onEdit={editMovie}
                        onDelete={deleteMovie}
                    />
                ))}
            </div>
        </div>
    );
};

export default MoviePage;