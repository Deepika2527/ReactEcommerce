
import React from 'react';
import {Routes, Route} from 'react-router-dom'
import './App.css'
// import Nav from './stores/components/Nav';
import LandingPages from './stores/pages/LandingPages';
import Watches from './stores/components/Watches';
import MobilePage from './stores/pages/MobilePage';
import Computers from './stores/pages/Computers';
import WatchPage from './stores/pages/WatchPage';


function App() {
  return (
    <>
   
   <Routes>
         <Route path = "/" element={ <LandingPages/>}/>
         <Route  path = "/mobile" element={<MobilePage/>}  />
         <Route path= "/computer" element={<Computers/>} />
        <Route path="/watches" element={<WatchPage/>}/>
        
   </Routes>
  
    </>
  )
}

export default App