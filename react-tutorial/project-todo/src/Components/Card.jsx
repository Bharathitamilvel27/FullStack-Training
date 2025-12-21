function Card({
    id=0,
    title="defaut title",
    description="default description",
    handleDeleteButton,
    handleEditButton
    })
    {
return(
   
    <div className="min-w-sm max-w-sm bg-gray-300  m-4 p-4 rounded -sm">
    <h3 className="font-semibold uppercase text-"> {id}. {title}</h3>
    <p className="p-2 pb-4 text-blue-900">{description}</p>
    <div className="flex justify-end gap-2" >
        <button className="bg-amber-600" onClick={()=>handleEditButton(id-1)}>Edit</button>
        <button className="bg-red-500" onClick={()=>handleDeleteButton(id-1)} > Delete</button>
    </div>
    </div>

);
}
export default Card;