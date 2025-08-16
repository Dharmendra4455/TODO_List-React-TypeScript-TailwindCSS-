import { useState } from "react"

const Hero = () => {
    
 const [task, settask] = useState<string[]>([]);
const [inputValue, setInputValue] = useState("");

  const taskhandler=():void=>{
  if(inputValue.trim() !== "") {
    if(task.find(item => item === inputValue.trim())) {
      alert("Task already exists");
       setInputValue(""); // Clear the input field after adding the task
      return;
    }
    else {
    settask([...task, inputValue.trim()]);
    setInputValue(""); // Clear the input field after adding the task
    }
   }
}
  const inputhandler=(e:React.ChangeEvent<HTMLInputElement>):void=>{
  setInputValue(e.target.value);
  }
  const deletehandler = (i:number): void =>{
    let isdelete=prompt("type 'yes' to delete the task");
    if(isdelete?.toLocaleLowerCase()=== "yes"){
    const remainingtasks=task.filter((_,index )=> index!==i )
    settask(remainingtasks);}
  };
  const tophandler = (i:number): void => {
    if(i>0) {
      const temp=task[i];
          task[i]=task[i-1];
          task[i-1]=temp;
          settask([...task]);
    }
  }
  const downhandler = (i:number): void => {
    if(i<task.length-1) {
      const temp=task[i];
          task[i]=task[i+1];
          task[i+1]=temp;
          settask([...task]);
    }
  }
  return (
    <>
   <div className="outercontaine  flex justify-center">
     <div className="container w-full  flex justify-center ">
      <div className="content">
        <div className="heading flex justify-center mt-2 mb-2">
        <h1 className="text-red-600 inline-block font-bold text-2xl">Todo List</h1>
        </div>
        <div className="taskcontentborder-2 border-b-gray-800  ">
        <div className="inputandbutton">
    <input  onChange={inputhandler} value={inputValue} type="text" className="pt-2 pb-2 text-lg font-semibold font-sans rounded border-2 pl-2 min-w-56 w-[65vw] max-w-7xl" placeholder="Enter task"/>
          <button onClick={taskhandler} className="pl-3 pr-3 pt-[11px] pb-[11px]  border-2 rounded ml-1 font-semibold bg-blue-600 text-white  hover:scale-102">add</button>
        </div>
       
           { task.map((taskItem, index) => (
               <div id={index.toString()} className="list mt-2 flex justify-end-safe border-2 rounded min-w-56 w-[77vw] sm:w-[70vw]  max-w-7xl overflow-x-auto ">
                 <div className="taskitem w-[50vw] min-w-[320px]  max-w-7xl overflow-x-auto">
                   <div className="pl-1 pt-2 pb-2 text-lg font-semibold font-sans rounded ">{taskItem}</div>
                 </div>

                 <div onClick={()=>tophandler(index)}className="bg-blue-600 hover:scale-102 rounded inline-block pl-3 pr-3 ml-1 mt-0.5 mb-0.5 pt-1  pb-1 UP text-lg">Top</div>
                 <div onClick={()=>downhandler(index)}className="bg-blue-600 hover:scale-102 rounded inline-block pl-3 pr-3 ml-1 mt-0.5 mb-0.5 pt-1  pb-1 Down text-lg">Down</div>
                 <div onClick={()=>deletehandler(index)} className="bg-red-600  hover:scale-102 rounded inline-block pl-3 pr-3 ml-1  mt-0.5 mb-0.5    mr-0.5 pt-1 pb-1 delete text-lg">Delete</div>
               </div>
            ))}
        
        </div>
      </div>
    
    </div>
   </div>
    </>
  )

}
export default Hero