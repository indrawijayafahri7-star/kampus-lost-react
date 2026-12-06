import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [menuAktif, setMenuAktif] = useState("");

  function pilihMenu(menu) {
    setMenuAktif(menu);
  }

  return (
    <div className="app-container">
      <Header />

      <main>
        <Hero onPilihMenu={pilihMenu} />

        {menuAktif && (
          <p className="status-menu" role="status">
            Kamu memilih menu {menuAktif}.
          </p>
        )}

        <FeatureSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
