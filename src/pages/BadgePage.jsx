import {useEffect, useState} from "react";
import ListBadgeItem from "../components/lists/ListBadgeItem.jsx";
import './BadgePage.css'

export default function BadgePage (){
    const [badges, setBadges] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/badges")
            .then(res => res.json())
            .then(data => setBadges(data))
            .catch((error) => console.error("Chargement des badges", error));
    }, []);

    return (
        <main className="defis-page">
            <section className="defis">
                <h1>Tous les badges</h1>
                <ListBadgeItem badges={badges} />
            </section>
        </main>
    )
}