import React, { useEffect, useState } from 'react'
import  DesboardLayout from '../Components/DesboardLayout'
import axios from 'axios'
import { Table } from 'react-bootstrap'

const Users = () => {
  const [users ,setUsers]=useState([])
  const [search , setSearch]=useState('')
  const fetchusers= async()=>{
   try{
     const res= await axios.get('/data/users.json')
    setUsers(res.data)
    console.log(res.data)
   }catch(error){
    console.log(error)
   }
  }
  useEffect(()=>{
    fetchusers()
  },[])
  const filterUsers=users.filter((users)=>
   users.name?.toLowerCase().includes(search.toLocaleLowerCase())||
    users.email?.toLowerCase().includes(search.toLocaleLowerCase())||
    users.phone?.toString().includes(search)
  )
  return (
    <>
        <DesboardLayout>
            <div className="order-header m-2">
             <h4>All users</h4>
             <div className="order-search">
             <input type='search' placeholder="Search"  onChange={(e)=>setSearch( e.target.value)} value={search} />
             {/*<button>Search</button>*/}
             </div>
           </div>

           <Table bordered StrictMode className='mt-5'>
            <thead>
            <tr>
              <th>Sr no.</th>
              <th>Profile</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Action</th>
            </tr>
         </thead>
         <tbody>
          {
            filterUsers.map(( data ,i)=>(
              <tr key={i}>
                <td>{i+1}</td>
                <td> <img src={data.avatar} alt={data.name} style={{width:"60px",borderRadius:"50%" }}/></td>
                <td>{data.name}</td>
                <td>{data.email}</td>
                <td>{data.phone}</td>
                <td>{data.city}</td>
                <td>
                  <button className='btn-primary btn'>View</button>
                </td>

              </tr>
            ))
          }
         </tbody>
           </Table>


      
        </DesboardLayout>
    </>
  )
}

export default Users
