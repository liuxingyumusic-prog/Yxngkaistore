
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatSupport from './components/ChatSupport';
import Snowfall from './components/Snowfall';
import Home from './pages/Home';
import MobileLegends from './pages/MobileLegends';
import MobileLegendsPH from './pages/MobileLegendsPH';
import Success from './pages/Success';
import UniversalShop from './pages/UniversalShop';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans relative overflow-x-hidden">
        <Header />
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mobile-legends" element={<MobileLegends />} />
            <Route path="/mobile-legends-ph" element={<MobileLegendsPH />} />
            <Route path="/shop/:gameId" element={<UniversalShop />} />
            <Route path="/success" element={<Success />} />
          </Routes>
        </main>
        <Footer />
        <ChatSupport />
        
        {/* Snowfall as an overlay with pointer-events-none */}
        <Snowfall />
      </div>
    </Router>
  );
};

export default App;
