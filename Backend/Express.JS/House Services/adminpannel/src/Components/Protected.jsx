import React from 'react'
import { Outlet, Navigate ,useLocation} from 'react-router-dom'

const Protected = () => {
    const Location= useLocation();
    const token= localStorage.getItem('token')
    
    

  return token ? <Outlet/>: <Navigate  to='/login' state={{from:Location}} replace/>
    
}

export default Protected