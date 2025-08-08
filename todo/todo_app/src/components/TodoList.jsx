import React from 'react'
import './TodoList.css'
import { ImCross } from "react-icons/im";
const TodoList = (props) => {
    
  return (
    <div id='list_div'>
        <li>{props.item}
            <span onClick={e=>{
              props.spanonclick(props.index)
            }} >Edit</span>
            <span> <ImCross onClick={e=>{
                props.deletelist(props.index)
            }}/></span>
        </li>
    </div>
  )
}

export default TodoList