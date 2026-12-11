export default function ProfilSelect({ users, valeur, onChange }) {
    return (
        <div>
            <label htmlFor="profil">Espace affiché</label>
            <select
                id="profil"
                value={valeur}
                onChange={(event) => onChange(event.target.value)}
            >
                <option value="visiteur">Visiteur</option>
                {users.map((user) => (
                    <option key={user.id} value={user.id}>
                        {user.nom}
                    </option>
                ))}
            </select>
        </div>
    );
}