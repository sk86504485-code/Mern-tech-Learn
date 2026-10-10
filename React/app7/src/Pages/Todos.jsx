import  {useState,useEffect} from 'react'

const Todos = () => {
   const[todos,setTodos] = useState([])
   const fatchtodo =async()=>{
      try{
        const res= await fetch("https://jsonplaceholder.typicode.com/todos")
        const data= await res.json()
       // console.log(data);
        setTodos(data)
      }catch(error){
        console.log(error);

      }
   }
   useEffect(()=>{
    fatchtodo();
    console.log(todos)

   },[])
  return (
    <>
    <h1>Fatch data  from API using fatch function </h1>
   <table className='table' >
    <thead>
      <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Completed</th>
      </tr>
      </thead>
      <tbody>
   
       {
        todos.map((t)=>(
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td>{t.completed ? "true":"false"}</td>
          </tr>
        ))
       }
       </tbody>
     
</table>
      
    </>
  )
  
}

export default Todos
