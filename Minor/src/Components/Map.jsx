import React, { useState } from "react";
import Navbar from "./Navbar";
import { assets } from "../assets/assets";
import { MdCyclone } from "react-icons/md";
// ...existing code...

function Map(){
    const [hoverIndex, setHoverIndex] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null); // added

    const images=[
        {top:"51%",left:"46.0%",name:"Ditwah",lat:" 8.4°N",long:"81.0°E",description:"Cyclone Ditwah was a weak but catastrophic tropical cyclone that formed in the North Indian Ocean in late November 2025, causing widespread devastation in Sri Lanka and Southern India before dissipating as a remnant low on 3 December 2025.It originated from a well-marked low-pressure area over the southwest Bay of Bengal on 26 November 2025, rapidly intensifying into a cyclonic storm within 24–36 hours due to favorable conditions like warm sea surface temperatures and low vertical wind shear."},
        {top:"49%",left:"50.9%",name:"koto",lat:" 13.6°N",long:"112.3°E",description:"Typhoon Koto, known in the Philippines as Typhoon Verbena, was a significant tropical cyclone that formed in the Pacific Ocean in November 2025 and dissipated by December 3, 2025.It developed off the eastern coast of Mindanao on November 23, 2025, and tracked westward across the Philippines, making seven landfalls before emerging into the South China Sea, where it intensified into a typhoon before gradually weakening and dissipating."},
       
    ]
    return (
        <div className="w-full h-[125vh] bg-[#02122A]">
            <Navbar></Navbar>
            <h1 className="text-white text-3xl ml-71 mt-5">Cyclone Map</h1>
            <h1 className="text-white text-xs ml-71 mt-3 mb-8">interactive map tracking current cyclone</h1>
            <div className="w-[100%] h-[70vh] relative flex  justify-center ">
                <img className="w-[60%] h-[100%] " src={assets.worldmap} alt="" />
                <div className="w-100 h-[10%] flex flex-col  py-1 px-4 gap-2  ">
                  <div className="w-full h-[40%] flex items-center gap-2 text-white">
                    <div className="w-3 h-3 bg-blue-500 "></div>
                    <h1>currently active</h1>
                  </div>
                 <div className="w-full h-[40%] flex items-center gap-2 text-white ">
                   <div className="w-3 h-3 bg-red-500 "></div>
                   <h1>upcoming cyclone</h1>
                 </div>
                  
                </div>
                {images.map((item, index)=>(           
                    <React.Fragment key={index}>
                      <MdCyclone
                        className="absolute text-blue-500 cursor-pointer transition-transform duration-150 hover:scale-110"
                        style={{ top: item.top, left: item.left, transform: "translate(-50%,-50%)" }}
                        onMouseEnter={() => setHoverIndex(index)}
                        onMouseLeave={() => setHoverIndex(null)}
                        onClick={() => setSelectedIndex(prev => prev === index ? null : index)} // added click
                        aria-label={`cyclone-${index}`}
                      />
                      {hoverIndex === index && (
                        <div
                          className="absolute bg-white text-black text-sm p-2 rounded shadow-lg whitespace-nowrap"
                          style={{
                            top: item.top,
                            left: item.left,
                            transform: "translate(-50%,-140%)", // move tooltip above icon
                            zIndex: 50
                          }}
                        >
                          <strong>{item.name}</strong>
                          <div className="text-xs"></div>
                        </div>
                      )}
                    </React.Fragment>
                ))}                                     
            </div>

            {/* details panel shown when an icon is clicked */}
            {selectedIndex !== null && (
              <div className="w-[70%] m-auto mt-4 p-4 bg-white text-black rounded shadow-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-semibold">{images[selectedIndex].name}</h2>
                    <p className="text-sm text-gray-700 mt-1">Position: {images[selectedIndex].lat} , {images[selectedIndex].long}</p>
                    <p className="text-sm text-gray-600 mt-2">{images[selectedIndex].description}</p>
                  </div>
                  <div>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded"
                      onClick={() => setSelectedIndex(null)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
        </div>
    )
}
export default Map;
