import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UiPage from './components/UiPage'
import TodoList from './components/TodoList'

function App() {
  // let flag = false
  const [taskList,setTaskList] = useState([])
  const [flag,setFlag] = useState(false)

  function addList(inputText){
    if(inputText!==""){
      setTaskList([...taskList,inputText])
    }
  }

  const deleteListItem = (key)=>{
    const newListItems = [...taskList]
    newListItems.splice(key,1)
    setTaskList([...newListItems])
  }
  console.log(taskList);

  function spanonclick(v){
    setFlag(true)
    console.log(taskList[v]);
    console.log(document.getElementById("input_form").value);
    document.getElementById("input_form").value = taskList[v]
  }

  return (
    <div className='app_container'>
      <UiPage addList={addList} flag_val={flag}/>
      {
        taskList.map((listitem,i)=>{
          return (
            <TodoList key={i} index={i} deletelist={deleteListItem} item={listitem} spanonclick={spanonclick}/>
          )
        })
      }
    </div>
  )
}

export default App
