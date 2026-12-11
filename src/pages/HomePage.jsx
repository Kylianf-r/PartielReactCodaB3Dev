import ProgressGaugePage from "../components/buttons/ProgressGauge.jsx";

export default function HomePage({profilActif}) {
    return (
        <main className="main">
            <section>
                <h1>Bienvenue « Karim » sur ton Tableau de bord !</h1>
                <p>Espace : {profilActif}</p>
            </section>
            <section>
                <h2>Ton défi du jour :</h2>
                <ProgressGaugePage/>
                <h2>Tes activités :</h2>
            </section>
        </main>
    )
}