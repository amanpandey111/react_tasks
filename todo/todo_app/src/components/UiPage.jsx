import React, { useState } from 'react'
import './UiPage.css'

const UiPage = (props) => {
    const [inputText,setText] = useState("")
    
    function handleSubmit(e){
        e.preventDefault()
        console.log("button submited");
    }

    console.log(props.flag_val);
  return (
    <div className='uipage'>
        <h1>Todo App Using react</h1>
        <form id='form' onSubmit={handleSubmit}>
            <input type="text" name='todo' id="input_form" value={inputText}
            onChange={e=>{setText(e.target.value)}}
             />
            <button type="submit" 
            onClick={()=>{
                props.addList(inputText)
                setText("")
            }}
             >{props.flag_val?"update":"ADD"}</button>
        </form>
        {/* <div>
            {inputText}
        </div> */}
    </div>
  )
}

export default UiPage