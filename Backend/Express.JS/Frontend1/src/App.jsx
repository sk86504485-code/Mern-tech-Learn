import React from 'react'
import{BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Signup from './pages/Signup'
import AddProduct from './pages/AddProduct';
import Login from './pages/Login'
import Profile from './pages/Profile';
import FileSeen from './pages/FileSeen';
import Fullproduct from './pages/FullProduct'
const App = () => {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/addproduct' element={<AddProduct/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/file' element={<FileSeen/>}/>
        <Route path='/fullproduct' element={<Fullproduct/>}/>
      </Routes>
    </Router>
      
    </>
  )
}

export default App
