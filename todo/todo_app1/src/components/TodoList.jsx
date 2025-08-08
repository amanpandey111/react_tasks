import React from 'react'
import './todolist.css'
import { RxCross1 } from "react-icons/rx";

const TodoList = ({task_list,handledelete, handleedit,count}) => {
    console.log(task_list);
  return (
    <div className='todolist'>
        <ul>
            {
                task_list.map((t,index)=>(
                    <li>
                        <p>{index+1}</p>
                        <span key={t.id}>{t.task}</span>
                        <button id='edit_button' onClick={()=>{handleedit(t.id)}} >Edit</button>
                        <button id='cross_button' onClick={()=>{handledelete(t.id)}}><RxCross1 /></button>
                    </li>
                ))
            }
        </ul>
    </div>
  )
}

export default TodoList