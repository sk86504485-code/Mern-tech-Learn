import React, { useEffect, useState } from 'react'
import DesboardLayout from './../Components/DesboardLayout';
import './CSS/order.css'
import axios from "axios"
import { Table } from 'react-bootstrap';


const Orders = () => {
  const [order ,setOrder]=useState([]);
  const[search, setSearch]=useState('');
  const fetchOrder= async()=>{
    try{
       const res=  await axios.get('/data/order.json')
        setOrder( res.data)
        
    }catch(error){
      console.log(error);
    }
   
  }
  
useEffect(()=>{
    fetchOrder();
   
  },[])


  const filterOrders= order.filter((order)=>
  order.coustomerEmail?.toLowerCase().includes(search.toLocaleLowerCase())||
  order.status?.toLowerCase().includes(search.toLocaleLowerCase())||
  order.orderDate?.toLowerCase().includes(search.toLocaleLowerCase())
  
  )


  return (
    <div>
        <DesboardLayout>
           <div className="order-header m-2">
             <h4>All Order</h4>
             <div className="order-search">
             <input type='search' placeholder="Search"  onChange={(e)=>setSearch(e.target.value)} value={search} />
            {/* <button>Search</button>*/}
             </div>
           </div>

           <h1> There  will a table</h1>
           <Table bordered StrictMode style={ {textAlign:"center"}}>
            <thead>
            <tr>
              <th>Sr no.</th>
              <th>Order Date</th>
              <th>Coustumar Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
           </thead>
            <tbody>
              {
                filterOrders.map((data, i)=>(
                  <tr key={i}>
                    <td>{i+1}</td>
                    <td>{data.orderDate}</td>
                    <td>{data.coustomerEmail}</td>
                    <td>{data.status}</td>
                    <td>
                      <button className='btn btn-primary'>view</button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
           </Table>

            
        
        </DesboardLayout>
    </div>
  )
}

export default Orders
