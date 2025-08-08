import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [task,setTask] = useState("")
  const [task_list,setTask_list] = useState([])
  const [editid,setid] = useState(0)
  const [count,setcount] = useState(1)

  const handlesubmit = (e)=>{
    e.preventDefault()
    console.log(task);

    if(editid){
      const editmytask = task_list.find((t)=>t.id==editid);
      const updatedtodo = task_list.map((t)=>
        t.id == editmytask.id ? {id:t.id, task:task} : {id:t.id,task:t.task}
      );
      setTask_list(updatedtodo);
      setid(0);
      setTask("");
      return;
    }

    if(task!==""){
      setTask_list([...task_list,{count:count,id:`${task}-${Date.now()}`,task:task}])
      setcount(count+1)
      setTask("")
    }
    
  }

  const handleEdit = (id) =>{
    console.log(id);
    const edittask = task_list.find((i)=>i.id == id)
    console.log(edittask);
    setTask(edittask.task)
    setid(id)
  }

  const handleDelete = (id) =>{
    const update_list = task_list.filter((t)=>t.id !== id)
    setTask_list(update_list)
  }
  // console.log(task_list);
  return (
    <div id='main_app'>
      <h1>Todo List Using React</h1>
       <TodoForm
       handlesubmit = {handlesubmit}
       task = {task}
       setTask = {setTask}
       editid = {editid}
       />
       <TodoList task_list = {task_list}  handledelete = {handleDelete} handleedit = {handleEdit} count = {count} />
    </div>
  )
}

export default App
