import { useState } from 'react'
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

export default function App() {
  //const [count, setCount] = useState(0)

  return (
      <>
          <Header />
          <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/defis" element={<DefiPage />} />
              <Route path="/badges" element={<BadgePage />} />
              <Route path="/*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
      </>
  )
}
