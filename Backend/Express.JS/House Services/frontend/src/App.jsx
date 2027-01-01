import react from 'react'
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import Header from './Components/Header'
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Footer from './Components/Footer';
import About  from './Pages/About'
import  Contact  from './Pages/Contact';
import WhyChooseUs from './Pages/WhyChooseUs';
import Review from './Pages/Review';
import Services from './Pages/Services';
import BookService from './Components/BookServices';
const App=()=>{
  return(
       <>
       <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/why-us' element={<WhyChooseUs/>}/>
          <Route path='/reviews' element={<Review/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/bookservice' element={<BookService/>}/>
        </Routes>
        <Footer/>
       </Router>
       </>
  )
}
export default App;