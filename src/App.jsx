import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TournamentHighlights from './components/TournamentHighlights/TournamentHighlights';
import Tournaments from './components/Tournaments/Tournaments';
import Teams from './components/Teams/Teams';
import Schedule from './components/Schedule/Schedule';
import Statistics from './components/Statistics/Statistics';
import Sponsors from './components/Sponsors/Sponsors';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import RegistrationModal from './components/RegistrationModal/RegistrationModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const open = () => setIsModalOpen(true);

  return (
    <>
      <Navbar onRegister={open} />
      <main>
        <Hero onRegister={open} />
        <TournamentHighlights />
        <Tournaments onRegister={open} />
        <Teams />
        <Schedule />
        <Statistics />
        <Sponsors />
        <CTA onRegister={open} />
      </main>
      <Footer onRegister={open} />
      {isModalOpen && <RegistrationModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
}

export default App;
