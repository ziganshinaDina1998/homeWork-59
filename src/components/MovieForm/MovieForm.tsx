import { useState, type SubmitEvent, type ChangeEvent } from "react";

interface Props {
    onAdd: (name: string) => void;
}

const MovieForm = ({ onAdd }: Props) => {
    const [name, setName] = useState('');

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            return;
        }

        onAdd(name.trim());
        setName('');
    };

    return (
        <form className="MovieForm" onSubmit={handleSubmit}>
            <input
                type="text"
                value={name}
                onChange={handleChange}
                placeholder="Enter movie name"
            />
            <button type="submit">Add</button>
        </form>
    );
};

export default MovieForm;