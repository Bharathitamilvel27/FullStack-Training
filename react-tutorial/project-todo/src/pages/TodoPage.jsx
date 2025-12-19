import {useState} from 'react';
function TodoPage(){

    const[inputValue,setInputValues]=useState("");
    const[items,setItems]=useState([]);
    function handleAdd(){
        if(inputValue.trim()!=""){
            items.push(inputValue);
            setItems([...items]);
            setInputValues("");
        }
    }

    return(
        <>
        <h2> Todo Page</h2>
        <main>
            <input 
            type="text"
            value={inputValue}
            onChange={(e)=>setInputValues(e.target.value)}

            />
            <button onClick={handleAdd}> add task</button>

            <ol class="list-decimal pl-10">{
                items.map((value,index)=>{
                return <li  key={index}>{value}</li>
                })
            }
            </ol>
        </main>

        </>
    );

}
export default TodoPage;