
export default function DifficultyFilters({ difficulty, onDifficultyChange }) {
    return (
        <div className="controls">
            <label htmlFor="categorie">Difficulty : </label>
            <select
                id="categorie"
                value={difficulty}
                onChange={(e) => onDifficultyChange(e.target.value)}
            >
                <option value="Toutes">Toutes</option>
                <option value="facile">Facile</option>
                <option value="moyen">Moyen</option>
                <option value="ambitieux">Ambitieux</option>
            </select>
        </div>
    );
}