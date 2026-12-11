import ListChallengeCard from "../components/lists/ListChallengeCard.jsx";
import './DefiPage.css'
import {useEffect, useState} from "react";
import SearchBar from "../components/buttons/SearchBar.jsx";
import DifficultyFilters from "../components/filters/DifficultyFilters.jsx";

export default function DefiPage (){
    const [search, setSearch] = useState('');
    const [challenges, setChallenges] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/challenges")
            .then(res => res.json())
            .then(data => setChallenges(data))
            .catch((error) => console.error("Chargement des challenges", error));
    }, []);
    const [difficulty, setDifficulty] = useState("Toutes");
    const visibles = challenges.filter((p) =>
        difficulty === "Toutes" || p.difficulty === difficulty
    );
    return (
        <main className="defis-page">
            <section className="defis">
                <h1>Tes Défis</h1>
                <SearchBar search={search} setSearch={setSearch} />
                <DifficultyFilters
                    difficulty={difficulty}
                    onDifficultyChange={setDifficulty}
                />
                <ListChallengeCard challenges={visibles} search={search}/>
            </section>
        </main>
    )
}