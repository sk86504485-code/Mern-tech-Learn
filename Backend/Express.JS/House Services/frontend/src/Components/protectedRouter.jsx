import React from 'react'
import { Outlet, Nevigate } from 'react-router-dom'

const protectedRouter = () => {
    const token= localStorage.getItem('token')

  return token ? <Outlet/>: <Nevigate  to='/login' replace/>
    
}

export default protectedRouter
