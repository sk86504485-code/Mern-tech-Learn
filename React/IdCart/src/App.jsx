import React, { useState } from 'react'
import './App.css'

const App = () => {
  const[ Employee,setEmployee]=useState({
    name:'',
    designation:'',
    phone:'',
    empid:'',
    Image:''
    })
    console.log(Employee.name)
    console.log(Employee.empid)
  const heandlechange=(e)=>{

    setEmployee({
      ...Employee,
      [e.target.name]:e.target.value
    })
  }
  const heandleImage=(e)=>{
    const file=e.target.files[0];
    if(file){

      setEmployee({
        ...Employee,
        photo:URL.createObjectURL(file)
  
      })
    }
  }
  const downloadeImage=()=>{
    window.print();
  }
  return (
    <>
    <div className='Idcart-container'>
   <div className="form-box">
     <h2>Employee Id cart</h2>
     
      <input
       type="text"
        placeholder='Enter Your Name'
        name='name'
        onChange={heandlechange}
      />
      <input type="text"
      name='designation' 
      placeholder='Enter you Designation'
      onChange={heandlechange}
      />
      <input type="text" 
      name='phone'
      placeholder='Employee phone no.'
      onChange={heandlechange}
      />
    
      <input type="text" 
      name='empid'
      placeholder='Employee Id.'
      onChange={heandlechange}
      />
      <input type="file"
      accept='/image' 
      onChange={heandleImage}
       />
       <button onClick={downloadeImage} >Download IdCart</button>
     
   </div>
   <div className='Id-cart' id="id-cart">
    <div className="company">

   <img src="logo.png" className='companylogo' />
   <p>
    Chapeda puliy ,Geeta nagar, kanpur,
    Utter Pradesh <br />
    +91 8650448526
   </p>
 
   {
    Employee.photo ?(
      <img
      
       src={Employee.photo}
        alt="Employee Photo"
        className='employeephoto'/>
    ):(
      <div className='employeephoto'>Photo</div>
    )
   }
   {/*Employee name */}
   
    <h3>{Employee.name|| "Employee name"}</h3>
    
  <div className='details'>
    <p>
      <b>Degignation : </b>
      <span>{Employee.designation|| "--------"}</span>
    </p>
    <p>
      <b>Employee ID : </b>
      <span>{Employee.empid||"------"}</span>
    </p>
    <p>
      <b>Phone No. : </b>
      <span>{Employee.phone||"--------"}</span>
    </p>
  </div>
  <div className="footar">
    <p>www.codecraft.com</p>
    <p>Employee Identity Card</p>
  </div>
  </div>
   </div>



    </div>
      
    </>
  )
}

export default App
