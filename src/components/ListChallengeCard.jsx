import ChallengeCard from "./ChallengeCard.jsx";

export default function ListChallengeCard( {challenges} ) {
    return (
        <section className="categorie">
            {challenges.map((challenge) => (
                <ChallengeCard key={challenge.id} {...challenge} />
            ))}
        </section>
    )
}