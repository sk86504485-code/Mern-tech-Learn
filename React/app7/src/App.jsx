import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import Home from './Pages/Home';
import Todos from './Pages/Todos';
import Image from "./Pages/Image"



const App = () => {
  
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/todos" element={<Todos/>}/>
        <Route path="/image" element={<Image/>}/>
      </Routes>
    </Router>
      
    </>
  )
  
}

export default App
