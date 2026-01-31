
import React from 'react';
import { Routes, Route } from 'react-router-dom'
import './App.css'
// import Nav from './stores/components/Nav';
import LandingPages from './stores/pages/LandingPages';
import Watches from './stores/components/Watches';
import MobilePage from './stores/pages/MobilePage';
import Computers from './stores/pages/Computers';
import WatchPage from './stores/pages/WatchPage';
import FurniturePage from './stores/pages/FurniturePage';
import WomenPage from './stores/pages/WomenPage';
import MensFashion from './stores/pages/MensFashion';
import AcPage from './stores/pages/AcPage';
import KitchenPage from './stores/pages/KitchenPage';
import BookPage from './stores/pages/BookPage';
import SpeakerPage from './stores/pages/SpeakerPage';
import TvPage from './stores/pages/TvPage';

import FridgePage from './stores/pages/FridgePage';
import MobileSingle from './stores/singles/MobileSingle';




function App() {
  return (
    <>

      <Routes>
        <Route path="/" element={<LandingPages />} />
        <Route path="/mobile" element={<MobilePage />} />
        <Route path="/computer" element={<Computers />} />
        <Route path="/watches" element={<WatchPage />} />
        <Route path="/women" element={<WomenPage />} />
        <Route path="/men" element={<MensFashion />} />
        <Route path="/furniture" element={<FurniturePage />} />
        <Route path="/ac" element={<AcPage />} />
        <Route path="/kitchen" element={<KitchenPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route path="/speaker" element={<SpeakerPage />} />
        <Route path="/tv" element={<TvPage />} />
        <Route path="/fridge" element={<FridgePage />} />
        <Route path ="/mobiles/:id" element={<MobileSingle/>}/>


      </Routes>

    </>
  )
}

export default App