import {useState} from 'react';
import Card from '../Components/Card';
function TodoPage(){

    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");
    const[items,setItems]=useState([]);
   /* function handleAdd(){
        if(title.trim()!=""){
            items.push(title);
            setItems([...items]);
            setTitle("");
        }
    }*/

    function handleAdd(){
        if(title.trim()!="" && description.trim()!=""){
            let obj={
                title:title,
                description:description
            }
            items.push(obj);
            setItems([...items]);
        }
        setTitle("");
        setDescription("");
    }
    function handleDelete(index){
        let temp=[];
        for(let i=0;i<items.length;i++){
            if(i!=index){
                temp.push(items[i]);
            }
            setItems(temp);
        }
    }
    function handleEdit(index){
        const newtitle=prompt("Enter new title");
        const newdesc=prompt("Enter new Description");
        if(newtitle!=null && newtitle.trim()!=null && newdesc!=null && newdesc.trim()!=null){
            let temp=[];
            for(let i=0;i<items.length;i++){
                if(i==index) {
                    let newobj={
                        title:newtitle,
                        description:newdesc
                    };
                    temp.push(newobj);
                
            }
            else temp.push(items[i]); 
        }
         setItems(temp);
    }
        else alert("Enter a valid details");
        
    }

    return(
        <>
        
        <main className="font-mono w-screen mt-10 min-h-screen flex flex-col justify-center items-center">
           <h2 className="uppercase text-center"> TodoList</h2>
        <section className="mb-4">
          
            <input 
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            />
            <br/>
            
            <textarea rows={5}
            placeholder="Enter Description"
            value={description}
            onChange={(e)=>setDescription(e.target.value)
            }/>
            

            <button onClick={handleAdd} className="bg-emerald-600"> add task</button>
            
           
                {
                items.map((value,index)=>{
                return <Card 
                key={index} 
                id={index+1}
               
                title={value.title}
                description={value.description}
                handleDeleteButton={handleDelete}
                handleEditButton={handleEdit}
                 />
                })
            }
             </section>
         
        </main>

        </>
    );

}
export default TodoPage;