import React from 'react'
import './todoform.css'

const TodoForm = ({handlesubmit,task,setTask,editid}) => {
  return (
    <div id='form_div'>
        <form action="" onSubmit={handlesubmit}>
            <input type="text" value={task} onChange={(e)=>{setTask(e.target.value)}} />
            <button type="submit">{editid?"Update":"Add"}</button>
        </form>
    </div>
  )
}

export default TodoForm