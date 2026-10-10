import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import MyRef from './Pages/MyRef'
import MyMemo from './Pages/MyMemo'
import MyCallback from './Pages/MyCallback'
const App = () => {
  return (
    <>
    <Router>
        <Routes>
            <Route  path='/' element={<Home/>}/>
            <Route  path='/ref' element={<MyRef/>}/>
            <Route  path='/memo' element={<MyMemo/>}/>
            <Route  path='/c' element={<MyCallback/>}/>
        </Routes>
    </Router>

    </>
  )
}

export default App