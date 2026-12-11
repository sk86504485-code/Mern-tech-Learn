import React from 'react'
import{BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Signup from './pages/Signup'
import AddProduct from './pages/AddProduct';
import Login from './pages/Login'
import Profile from './pages/Profile';
const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/addproduct' element={<AddProduct/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
    </Router>
      
    </>
  )
}

export default App
