import React from "react";
import Navbar from "./Navbar";
import { assets } from "../assets/assets";
import { LuClock12 } from "react-icons/lu";
import { GoDotFill } from "react-icons/go";
import { IoIosLeaf } from "react-icons/io";
import { Link } from "react-router-dom";
import { FcStackOfPhotos } from "react-icons/fc";
import { FcHighPriority } from "react-icons/fc";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";


function Home(){
    const handle=()=>(
        console.log("kuch to karna hai")
    )
    return(
        <div className="w-full h-screen webkit">
            <Navbar></Navbar>
            <div className="w-full text-white px-8 py-14 h-[80.6%] bg-[#02122A] overflow-hidden">
                <h1 className="text-5xl">Predict Cyclone,</h1>
                <h1 className="text-5xl mt-2">Prevent Disasters</h1>
                <p className="text-2sm mt-8">Enter a location to analyze the likelihood of a cyclone strike</p>
                <div className="w-full h-[60%] select-none flex gap-10 mt-10 px-3 py-3">
                    <div className="w-90 h-50 bg-[#020E1C]  text-zinc-400 p-4 rounded-md">
                        <h1 className="text-sm">ENTER LOCATION</h1>
                        <div className="mt-2 w-full h-10 bg-[#061220] rounded-md overflow-hidden flex items-center justify-between">
                            <h1 className="ml-5">E.g,Sambalpur.odisa</h1>
                            <div className="w-20 h-full flex items-center justify-center bg-[#004291]">
                                <h1>predict</h1>
                            </div>
                        </div>
                        <h1 className="text-xs mt-3">Ai-powered risk analysis based on real-time weather data</h1>
                        <h1 className="mt-2 text-sm ">COMMON LOCATIONS</h1>
                        <div className="flex items-center gap-3 mt-2 text-sm">
                            <h1 className="px-3 py-1 border bg-[#061220]  rounded-md">Raipur</h1>
                            <h1 className="px-3 py-1 border bg-[#061220] rounded-md">Bilaspur</h1>
                            <h1 className="px-3 py-1 border bg-[#061220] rounded-md">Dhamtari</h1>
                            <h1 className="px-3 py-1 border bg-[#061220] rounded-md">Kurud</h1>
                        </div>
                    </div>
                    <div className="w-91 h-50 bg-[#020E1C] text-zinc-400 p-2 flex ">
                        <img className="w-[50%] h-full object-cover" src={assets.cyclone_probability} alt="" />
                        <div className="w-[50%] h-full bg-[#021428]">
                            <div className="flex mt-1 gap-2 items-center">
                                <h1 className="px-3 py-1 bg-[#030E1C] rounded">Risk Level</h1>
                                <h1>- Low</h1>
                            </div>
                            <div className=" mt-5">
                                <h1 className="flex items-center gap-2"> <IoIosLeaf></IoIosLeaf>Wind Speed-32 mph</h1>
                                <h1 className="flex items-center gap-2"> <GoDotFill></GoDotFill>Humidity - 75%</h1>
                                <h1 className="flex items-center gap-2"> <LuClock12></LuClock12> Pressure   -     1006 hPa</h1>
                            </div>
                        </div>
                    </div>
                    <div className=""></div>
                </div>
                
            </div>
            <div className="w-full px-15 text-white py-15 h-[75%] bg-[#020E1C]">
                <h1 className="mb-9 text-xl text-center  font-bold">Comman location to secen</h1>
                <div className="flex w-[60%]  m-auto gap-10">
                    <Link to="/pridict" className="w-55 h-50 rounded-xl cursor-pointer hover:scale-103  bg-[#02122A]">
                    <div className="w-full h-[40%]  flex justify-center">
                        <img className="w-15 h-20 " src={assets.pridictionlogo} alt="" />
                    </div>
                    <h1 className="text-center text-xl mb-3">Prediction Model</h1>
                    <h1 className="text-center text-sm">cxplains factors con-</h1>
                    <h1 className="text-center text-sm">tributing to cyclone </h1>
                    <h1 className="text-center text-sm">forecast.</h1>
                
                </Link>
                <Link to="/maps" onClick={()=>handle()} className="w-55 hover:scale-103 h-50 rounded-xl cursor-pointer  bg-[#02122A]">
                    <div className="w-full h-[40%]  flex items-center justify-center">
                        <FcStackOfPhotos className="w-13 h-13"></FcStackOfPhotos>
                    </div>
                    <h1 className="text-center text-xl mb-3">Cyclone Map</h1>
                    <h1 className="text-center text-sm">interactive map</h1>
                    <h1 className="text-center text-sm">tracking current </h1>
                    <h1 className="text-center text-sm">cyclone activity</h1>
                
                </Link>
                <Link to='/alert'  className="w-55 h-50 rounded-xl cursor-pointer hover:scale-103  bg-[#02122A]">
                    <div className="w-full h-[40%] items-center  flex justify-center">
                        <FcHighPriority className="w-13 h-13 "></FcHighPriority>
                    </div>
                    <h1 className="text-center text-xl mb-3">Alert & Notifications</h1>
                    <h1 className="text-center text-sm">Custom alert for int-</h1>
                    <h1 className="text-center text-sm">pending cyclone</h1>
                    <h1 className="text-center text-sm">threats.</h1>
                
                </Link>
                </div>
                <div  className="w-[70%] flex justify-between h-10 m-auto  mt-20">
                    <div className="flex gap-4 text-zinc-300 items-center">
                        <h1>Privacy policy </h1>
                        <h1> Terms and Service </h1>
                    </div>
                    <div className="flex gap-3 items-center">
                        <FaTwitter></FaTwitter>
                        <FaFacebook></FaFacebook>
                        <FaLinkedin></FaLinkedin>

                    </div>
                </div>
                <div className=" w-60 h-10  flex items-center m-auto mt-13">
                            <img className="w-10 h-10 b" src={assets.cyclonelogolast} alt="" />
                            <h1>Cyclone Predictor</h1>
                            </div>
                
            </div>
        </div>
    )
}

export default Home
