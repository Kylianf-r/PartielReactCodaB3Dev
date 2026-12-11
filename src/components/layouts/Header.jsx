import './Header.css'
import {NavLink} from "react-router";
import logo from '../../assets/Ecoda-logo.png'

export default function Header (){
    return (
        <header>
            <nav className="navbar">
                <NavLink to="/" className="logo-link">
                    <img src={logo} alt="Accueil" className="logo" />
                </NavLink>
                <ul className="nav-links">
                    {/*<li><a href="/#boutique">Découvrir</a></li>*/}
                    <NavLink to="/defis">Mes Défis</NavLink>
                    <NavLink to="/badges">Mes Badges</NavLink>
                </ul>
                {/*<SearchButton search={search} setSearch={setSearch} />*/}
                {/*<div className="nav-actions">*/}
                {/*    <NavLink to="/inscription">S'inscrire</NavLink>*/}
                {/*    <NavLink to="/panier">Panier</NavLink>*/}
                {/*    <ThemeButton sombre={sombre} onToggle={() => setSombre(!sombre)} />*/}
                {/*</div>*/}
            </nav>
        </header>
    )
}