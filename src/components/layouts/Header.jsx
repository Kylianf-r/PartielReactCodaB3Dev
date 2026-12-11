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
                    <NavLink to="/defis">Mes Défis</NavLink>
                    <NavLink to="/badges">Mes Badges</NavLink>
                </ul>
            </nav>
        </header>
    )
}