import React from 'react'
import Desboard from './assets/Pages/Desboard'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Login from './assets/Pages/Login';
import { ToastContainer } from 'react-toastify';
import Contact from './Pages/Contact';
import Users from './Pages/Users';
import Product from './Pages/Product';
import Orders from './Pages/Orders';

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login/>}/>
          <Route path="/dashboard" element={<Desboard/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/users" element={<Users/>}/>
          <Route path="/products" element={<Product/>}/>
          <Route path="/orders" element={<Orders/>}/>
        </Routes>
      </Router>
      <ToastContainer />
    </>
  )
}

export default App

