
import './App.css';
import React,{useState} from "react";

function App() {
  const [value,setMonth]=useState("Month");
  const jan=function(){
    setMonth("January");
  }
  const feb=function(){
    setMonth("February");
  }
  const march=function(){
    setMonth("March");
  }
  return (
    <div className="App">
      <h2>{value}</h2>
     <button onClick={jan}>January</button>
      <button onClick={feb}>February</button>
       <button onClick={march}>March</button>
       
       
    </div>
  );
}

export default App;
