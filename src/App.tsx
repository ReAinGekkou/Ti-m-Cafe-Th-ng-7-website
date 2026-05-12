/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reservation from './components/Reservation';
import Game from './components/Game';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cafe-bg text-cafe-text selection:bg-cafe-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Reservation />
        <Game />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
