import React from 'react'
import Desboard from './assets/Pages/Desboard'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Login from './assets/Pages/Login';
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/dashboard" element={<Desboard/>}/>
          <Route path="/login" element={<Login/>}/>
        </Routes>
      </Router>
      <ToastContainer />
    </>
  )
}

export default App

