
export default function ObjectifFilters({ objectif, onObjectifChange }) {
    return (
        <div className="controls">
            <label htmlFor="categorie">Objectif : </label>
            <select
                id="categorie"
                value={objectif}
                onChange={(e) => onObjectifChange(e.target.value)}
            >
                <option value="Toutes">Toutes</option>
                <option value="Réduire mon empreinte carbone">Réduire mon empreinte carbone</option>
                <option value="Manger plus durable">Manger plus durable</option>
                <option value="Limiter mes déchets">Limiter mes déchets</option>
            </select>
        </div>
    );
}