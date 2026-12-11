import BadgeCard from "../cards/BadgeItem.jsx";

export default function ListBadgeItem({badges} ) {

    return (
        <section className="defis-grid">
            {badges.map((badge) => (
                <BadgeCard key={badge.id} {...badge} />
            ))}
        </section>
    )
}
