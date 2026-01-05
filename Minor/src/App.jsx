import React from "react";
import Navbar from "./Components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Map from "./Components/Map";
import Pridiction from "./Components/Pridiction";
import Alert from "./Components/Alert"

function App(){
  return(
   <div className="">
    
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/maps" element={<Map></Map>}></Route>
      <Route path="/pridict" element={<Pridiction></Pridiction>}></Route>
      <Route path="/alert" element={<Alert></Alert>}></Route>
    </Routes>
   </div>
  )
}
export default App