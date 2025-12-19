import {useState} from "react";
import React from "react";


function Counter(){
    const[count,setCount]=useState(0);
   /*
    function handleClick(){
        setCount(count+1);
    }*/
    
function handleClick(x){
  setCount(count+x);
}

    return(
     <>
     <div className="rounded-lg bg-lime-200 p-3 m-4 text-center shadow-lg w-fit">

      <button onClick={()=>handleClick(1)}>incre</button>
  
   {/* <button className="rounded-lg border-2 p-2 m-2 bg-blue-200 active:shadow-xl shadow-blue-100 " onClick={handleClick} > Increment</button> */}
   
      
     <button onClick={()=>setCount(count-1)}>Decrement</button>
     <button onClick={()=>setCount(0)}>Reset</button>
     <h2 className="text-red-600"> count: {count}</h2>
       </div>
     </>
   
    );
}
export default Counter;