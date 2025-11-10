import React from "react";
import Card from "./components/card";

const App = () => {
  return (
    <div>
      <div className="parent">
 
      <Card  user='rezaul karim' age={21} img="https://images.unsplash.com/photo-1761839258623-e232e15f7ff3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500"/> 
      <Card  user='karim' age={25} img="https://images.unsplash.com/photo-1762652847337-d0bb9764308b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500" /> 
      <Card user ='sakib sheikh' age ={24} img="https://plus.unsplash.com/premium_photo-1756142083651-81340ebf90af?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500" />
      </div>
      
    </div>
  )
}

export default App