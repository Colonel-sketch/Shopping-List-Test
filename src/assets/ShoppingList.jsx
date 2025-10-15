import { useState } from "react";
import Items from "./Items";

 function ShoppingList() {
    const [todo,setTodo]=useState("");
    const [todos,setTodos]=useState([]);
    function handleSubmit(e){
      e.preventDefault();
        setTodos([...todos,todo]);
        setTodo("");   
    }
  return (
    <div>
      <h2>My Shopping List</h2>
      <form onSubmit={handleSubmit}>
        <input 
        onChange={(e)=> setTodo(e.target.value)} 
        value={todo} type="text" 
        placeholder="Add item and quantity" />

        <button type="submit">Add</button>  
      </form>
             <h3>{todos.length === 0 ? "No items added" : "Items:"}</h3>
      {todos.map((item)=>(
        <Items key={item} item={item} />
       ))}
       <button onClick={()=>setTodos([])}>Clear List</button>
    </div>
  );
}

export default ShoppingList;