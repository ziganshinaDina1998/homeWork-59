import { memo, type ChangeEvent } from "react";
import type { Movie } from "../../interfaces.ts";

interface Props {
    movie: Movie;
    onEdit: (id: string, newName: string) => void;
    onDelete: (id: string) => void;
}

const MovieItem = memo(
    ({ movie, onEdit, onDelete }: Props) => {

        const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
            onEdit(movie.id, e.target.value);
        };

        return (
            <div className="MovieItem">
                <input
                    type="text"
                    value={movie.name}
                    onChange={handleChange}
                />
                <button type="button" onClick={() => onDelete(movie.id)}>
                    ✕
                </button>
            </div>
        );
    },
    (prevProps, nextProps) => {
        return (
            prevProps.movie.id === nextProps.movie.id &&
            prevProps.movie.name === nextProps.movie.name
        );
    }
);

export default MovieItem;