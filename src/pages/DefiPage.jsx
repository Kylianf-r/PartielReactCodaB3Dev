import ListChallengeCard from "../components/ListChallengeCard.jsx";
import './DefiPage.css'
import {useEffect, useState} from "react";
import SearchBar from "../components/SearchBar.jsx";

export default function DefiPage (){
    const [search, setSearch] = useState('');
    const [challenges, setChallenges] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/challenges")
            .then(res => res.json())
            .then(data => setChallenges(data))
    }, []);

    return (
        <main className="defis-page">
            <section className="defis">
                <h1>Tes Défis</h1>
                <SearchBar search={search} setSearch={setSearch} />
                <ListChallengeCard challenges={challenges} search={search}/>
            </section>
        </main>
    )
}