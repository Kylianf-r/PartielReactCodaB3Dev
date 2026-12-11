import {useEffect, useState} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import { Routes, Route } from "react-router";
import './App.css'
import HomePage from "./pages/HomePage.jsx";
import Footer from "./components/layouts/Footer.jsx";
import Header from "./components/layouts/Header.jsx";
import DefiPage from "./pages/DefiPage.jsx";
import BadgePage from "./pages/BadgePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ProfilSelect from "./components/buttons/ProfilSelect.jsx";

export default function App() {
    const [profilActif, setProfilActif] = useState("visiteur");
    const date = new Date();
    const [users, setUsers] = useState([]);
    useEffect(() => {
        fetch("http://localhost:3001/users")
            .then((res) => res.json())
            .then((data) => setUsers(data));
    }, []);
    const profilSelectionne = users.find((user) => user.id === profilActif);

    return (
      <>
          <Header />
          <ProfilSelect
              users={users}
              valeur={profilActif}
              onChange={setProfilActif}
          />
          <Routes>
              <Route path="/" element={<HomePage profil={profilSelectionne?.nom} />} />
              <Route path="/defis" element={<DefiPage />} />
              <Route path="/badges" element={<BadgePage />} />
              <Route path="/*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
      </>
  )
}
