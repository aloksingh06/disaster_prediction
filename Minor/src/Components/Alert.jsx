import React from "react";
import Navbar from "./Navbar";
import { assets } from "../assets/assets";

function Alert(){
    return(
    <div className="w-full h-screen bg-[#02122A]">
            <Navbar></Navbar>  
            <div className="w-full h-[91%]">
                <img className="w-full h-full " src={assets.cyclone} alt="" />
            </div>
    </div>
    )
}

export default Alert