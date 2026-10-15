import react, { use, useState } from 'react'
import './App.css'


const App = () =>{
  const [title, setTitle]=useState("")
  const [amount, setAmount]= useState("")
  const [expense, setExpense]=useState([])

const addExpense=(e)=>{
  e.preventDefault();
  const newExpense ={
    id:Date.now(),
    title:title.trim(),
    amount:Number(amount)
  }
  setExpense([...expense, newExpense])
  setTitle('')
  setAmount('')
  console.log(amount)

}
const total =expense.reduce((sum,item)=>sum + item.amount,0)


function deleteExpense(id){
  setExpense(expense.filter((item)=>item.id!==id))


}
  return (
    <>
    <div className="container">
      <h1>Expence Tracker</h1>
      <p className='subtitle'>Manage your daily expenses</p>
      <div className="total-box">
        <p>Total Expense</p>
        <h1>₹{total}</h1>
      </div>

      <h3>Add new expence</h3>
      <form action="" onSubmit={addExpense}>
      <input type="text"
      placeholder='Enter Expense Title'
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      required
      />
      <input type="number" 
      value={amount}
      placeholder='Enter Amount (₹)'
      onChange={(e)=>setAmount(e.target.value)}
      required
      />
      <button type='Submit'>Add Expense</button>

      </form>


      <h3 className='list-heading'>Expense history</h3>

      {
        expense.length===0 ?(
          <p className='empty'>No Add Expense</p>
        ):(
          expense.map((item)=>(
          <div className='expense-item' key={item.id}>
            <div>
              <h4>{item.title}</h4>
              <p>Expense</p>
            </div>
            <strong>₹{item.amount}</strong>
            <button className='delete-btn' onClick={()=>deleteExpense(item.id)}>
              Delete
            </button>
          </div>
          ))
        )
      }
    </div>
    
    </>

  )
};


export default App;