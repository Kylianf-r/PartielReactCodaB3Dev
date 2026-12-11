import ChallengeCard from "./ChallengeCard.jsx";

export default function ListChallengeCard( {challenges, search} ) {
    const recherche = search.trim().toLowerCase();
    const filteredChallenges = challenges.filter((challenge) =>
        challenge.title.toLowerCase().includes(recherche)
    );
    return (
        <section className="categorie">
            {filteredChallenges.map((challenge) => (
                <ChallengeCard key={challenge.id} {...challenge} />
            ))}
        </section>
    )
}
