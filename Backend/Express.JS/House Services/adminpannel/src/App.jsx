import React from 'react'
import {BrowserRouter as Router,Routes,Route} from  'react-router-dom'
import Login from './Pages/LoginA';
import Dashboard from './Pages/Deashboard';
import Dashboardlayout from './Components/Dashboardlayout'
import Services from './Pages/Services'
import Protected from './Components/Protected'
import Enquiries from './Pages/Enquiries';
import Review from './Pages/Review';
import Orders from './Pages/Order';

const App = () => {
  return (
    <>
    <Router>
    <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route element={<Protected/>}>
          <Route element={<Dashboardlayout/>}>
            <Route path='/' element={<Dashboard/>} />
            <Route path='/service' element={<Services/>}/>
            <Route path='/enquiries' element={<Enquiries/>}/>
            <Route path='/reviews' element={<Review/>}/>
            <Route path='/orders' element={<Orders/>}/>
          </Route>
    </Route>
   
   
    </Routes>
    
    </Router>
      
    </>
  )
}

export default App
