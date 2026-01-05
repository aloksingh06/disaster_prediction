// Prediction.jsx
import React, { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { GiMushroomCloud } from "react-icons/gi";

function Prediction() {
  const [formData, setFormData] = useState({
    Sea_Surface_Temperature: "",
    Atmospheric_Pressure: "",
    Humidity: "",
    Wind_Shear: "",
    Vorticity: "",
    Latitude: "",
    Ocean_Depth: "",
    Proximity_to_Coastline: "",
    Pre_existing_Disturbance: 0,
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    if (type === "checkbox") {
      setFormData(prev => ({ ...prev, [name]: checked ? 1 : 0 }));
      return;
    }
    // keep empty string if value is empty
    if (type === "number") {
      setFormData(prev => ({ ...prev, [name]: value === "" ? "" : Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic front-end validation: ensure at least SST is present
    if (formData.Sea_Surface_Temperature === "" && formData.Wind_Shear === "") {
      alert("Please provide data to predict the cyclone");
      return;
    }

    // Prepare payload: remove empty-string fields so backend receives null for missing Optionals
    const payload = {};
    Object.keys(formData).forEach((k) => {
      payload[k] = formData[k] === "" ? null : formData[k];
    });

    console.log("Sending payload:", payload);

    setLoading(true);
    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", payload, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("Response:", response.data);
      setResult(response.data);
    } catch (err) {
      console.error("Request failed:", err);
      if (err.response) {
        // backend returned error code
        alert(`Backend error ${err.response.status}: ${JSON.stringify(err.response.data)}`);
      } else if (err.request) {
        alert("No response from backend. Is the FastAPI server running on 127.0.0.1:8000?");
      } else {
        alert("Error: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "Sea_Surface_Temperature", label: "Sea Surface Temperature (°C)" },
    { name: "Atmospheric_Pressure", label: "Atmospheric Pressure (hPa)" },
    { name: "Humidity", label: "Humidity (%)" },
    { name: "Wind_Shear", label: "Wind Shear (m/s)" },
    { name: "Vorticity", label: "Vorticity (s^-1)" },
    { name: "Latitude", label: "Latitude (°)" },
    { name: "Ocean_Depth", label: "Warm Layer Depth (m)" },
    { name: "Proximity_to_Coastline", label: "Proximity to Coast (km)" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#02122A]">
      <Navbar />
      <h1 className="mx-auto mt-10 text-white text-3xl flex items-center gap-2 w-fit px-8">
        <GiMushroomCloud /> Cyclone Predictor System
      </h1>

      <form onSubmit={handleSubmit} className="w-[60%] m-auto mt-10 bg-gray-800 p-8 rounded-lg flex flex-col gap-4 text-white">
        {fields.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label className="text-sm font-semibold">{f.label}</label>
            <input
              className="w-full h-10 border border-gray-500 rounded-md px-4 bg-gray-700 text-white"
              placeholder={f.label}
              type="number"
              step="any"
              name={f.name}
              value={formData[f.name]}
              onChange={handleChange}
            />
          </div>
        ))}

        <div className="flex items-center gap-2">
          <input
            id="disturbance"
            type="checkbox"
            name="Pre_existing_Disturbance"
            checked={formData.Pre_existing_Disturbance === 1}
            onChange={handleChange}
            className="h-4 w-4"
          />
          <label htmlFor="disturbance" className="text-white">Pre-existing Disturbance</label>
        </div>

        <button disabled={loading} type="submit" className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md font-semibold">
          {loading ? "Predicting..." : "Predict"}
        </button>

        {result && (
          <div className="mt-8 bg-gradient-to-br from-blue-900 to-gray-900 p-6 rounded-lg border border-blue-500">
            <h2 className="text-2xl font-bold text-white mb-6">Prediction Results</h2>
            
            {/* Probability Display */}
            <div className="mb-6">
              <p className="text-sm text-gray-300 mb-2">Probability of Cyclone Formation:</p>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-red-500 h-full transition-all duration-500"
                    style={{ width: `${(result.cyclone_prediction * 100).toFixed(2)}%` }}
                  ></div>
                </div>
                <span className="text-3xl font-bold text-white min-w-fit">
                  {(result.cyclone_prediction * 100).toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Risk Assessment */}
            <div className="bg-gray-800 p-4 rounded-md">
              <p className="text-sm text-gray-300 mb-2">Risk Level:</p>
              <p className="text-xl font-semibold">
                {result.cyclone_prediction >= 0.7 ? (
                  <span className="text-red-400">🔴 High Risk</span>
                ) : result.cyclone_prediction >= 0.4 ? (
                  <span className="text-yellow-400">🟡 Moderate Risk</span>
                ) : (
                  <span className="text-green-400">🟢 Low Risk</span>
                )}
              </p>
            </div>

            {/* Additional Details */}
            {result.score !== undefined && (
              <div className="mt-4 text-sm text-gray-300">
                <p>Confidence Score: <strong>{(result.score * 100).toFixed(2)}%</strong></p>
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

export default Prediction;
