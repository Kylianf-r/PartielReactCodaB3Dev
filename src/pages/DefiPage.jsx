import ListChallengeCard from "../components/ListChallengeCard.jsx";
import './DefiPage.css'
import {useEffect, useState} from "react";

export default function DefiPage (){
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
                <ListChallengeCard challenges={challenges} />
            </section>
        </main>
    )
}