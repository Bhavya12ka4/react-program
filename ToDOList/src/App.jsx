
// import React, { useState } from "react";
// import Logic from './Logic.jsx';

// function App() {
//   const [inputText, setInput] = useState("");
//   const [submittedTask, setSubmittedTask] = useState([]);

//   function handleSubmit(e) {
//     e.preventDefault();
//     if (inputText.trim() === "") return;

//     setSubmittedTask(tasks => [...tasks, inputText]);
//     setInput("");
//   }

//   return (
//     <>
//       <div>
//         <h1>To Do List</h1>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             onChange={e => setInput(e.target.value)}
//             value={inputText}
//             placeholder="Enter Something"
//           />
//           <button type="submit">ADD</button>
//         </form>

//         {submittedTask.map((task, index) => (
//           <Logic key={index} work={task} />
//         ))}
//       </div>
//     </>
//   );
// }

// export default App;

import React,{useState} from "react";
import Logic from './Logic.jsx';
function App()
{
  const [inputText,setInput] = useState("");
  const [submittedTask,setSubmittedTask] = useState([]);
  function handleChange(e)
  {
    e.preventDefault()
    if(inputText.trim() === "") return alert("Please enter a task");

    setSubmittedTask(tasks=>[...tasks,inputText]);
    setInput("");
  }

  function handleDelete(indexToDelete) {
	setSubmittedTask(tasks=>tasks.filter((_,index) => index !== indexToDelete))
  }
  return(
      <>
      <div>
        <h1>To Do List</h1>
        <form onSubmit={handleChange}>
          <input type="text" onChange={e => setInput(e.target.value)} value={inputText} placeholder="Enter Something" autoFocus/>
          <button type="submit">ADD</button>
        </form>

        <div className="task-list">
          {submittedTask.map((task,index)=>(
            <Logic key={index} work={task} onDelete={()=>handleDelete(index)}/>
          ))}
        </div>
      </div>
    </>
  )
}

export default App 


// // import { useState } from 'react'
//   // import './App.css'
//   // import Logic from './Logic.jsx'

//   // function App() {
//   //   const [inputValue, setValue] = useState("")
//   //   const [submittedTask, setSubmittedTask] = useState([])

//   //   function handleChange(e){
//   //     e.preventDefault();
//   //     if(inputValue.trim() === "") return; 
//   //     setSubmittedTask([...submittedTask,inputValue])
//   //     setValue("");
//   //     // <Logic work={submittedTask}/>
//   //   }
//   //   return (
//   //     <>
//   //       <div>
//   //         <h1>To Do List is here</h1>
//   //         <form onSubmit={handleChange}>
//   //           <input 
//   //           type="text" 
//   //           onChange={(e)=>setValue(e.target.value)} 
//   //           value={inputValue} 
//   //           placeholder='Enter Your Task here'/>
//   //           <button type='submit'>Add</button>
//   //         </form>

//   //         <div>
//   //           {submittedTask.map((task,index)=>(
//   //             <Logic key={index} work={task}/>
//   //           ))}
//   //         </div>
//   //       </div>
//   //     </>
//   //   )
//   // }

//   // export default App