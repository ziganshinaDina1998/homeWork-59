import './JokePage.css';
import { useEffect, useState } from "react";
import type { ApiJoke } from "../../interfaces.ts";
import JokeCard from "../../components/JokeCard/JokeCard.tsx";

const url = 'https://api.chucknorris.io/jokes/random';

const JokePage = () => {
    const [joke, setJoke] = useState<string>('');

    const fetchJoke = async () => {
        const response = await fetch(url);

        if (response.ok) {
            const jokeApi: ApiJoke = await response.json();
            setJoke(jokeApi.value);
        }
    };

    useEffect(() => {
        void fetchJoke();
    }, []);

    return (
        <div className="JokePage">
            <h2>Chuck Norris Joke</h2>

            {joke ? <JokeCard text={joke} /> : <p className="JokeLoading">Loading...</p>}

            <button type="button" className="JokeBtn" onClick={() => void fetchJoke()}>
                New joke
            </button>
        </div>
    );
};

export default JokePage;