import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

function Navbar(){
  return(
    <div className="w-full h-15 bg-[#01112B] text-white flex items-center p-5 ">
        <div className="h-full w-[55%] flex items-center">
            <img className="w-10 h-10 b" src={assets.cyclone_logo} alt="" />
            <h1>Cyclone Predictor</h1></div>
        <div className="flex gap-12">
           <Link to='/'>Home</Link>
           <Link to="/maps">Maps</Link>
           <Link to="/alert">Alert</Link>
           <Link to="/about">About</Link>
           
            
        </div>
        <div className="ml-18">
            <button className="px-4 py-2 bg-blue-400 rounded-md cursor-pointer">Login/Signup</button>
        </div>
    </div>
  )
}
export default Navbar