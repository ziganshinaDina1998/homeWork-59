import './App.css';
import { useState } from "react";
import MoviePage from "./pages/MoviePage/MoviePage.tsx";
import JokePage from "./pages/JokePage/JokePage.tsx";

const App = () => {
    const [activePage, setActivePage] = useState<'movies' | 'jokes'>('movies');

    return (
        <>
            <nav className="Nav">
                <button type="button" onClick={() => setActivePage('movies')}>
                    Task 1: Movies
                </button>
                <button type="button" onClick={() => setActivePage('jokes')}>
                    Task 2: Jokes
                </button>
            </nav>

            {activePage === 'movies' ? <MoviePage /> : <JokePage />}
        </>
    );
};

export default App;