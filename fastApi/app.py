from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import pickle
import os

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load your model
model_path = os.path.join(os.path.dirname(__file__), "cyclone_model.pkl")
with open(model_path, "rb") as f:
    model = pickle.load(f)

# Create API input model
class CycloneFeatures(BaseModel):
    Sea_Surface_Temperature: float
    Atmospheric_Pressure: float
    Humidity: float
    Wind_Shear: float
    Vorticity: float
    Latitude: float
    Ocean_Depth: float
    Proximity_to_Coastline: float
    Pre_existing_Disturbance: int

@app.post("/predict")
def predict_cyclone(data: CycloneFeatures):
    # Convert input to numpy array
    features = np.array([[data.Sea_Surface_Temperature,
                          data.Atmospheric_Pressure,
                          data.Humidity,
                          data.Wind_Shear,
                          data.Vorticity,
                          data.Latitude,
                          data.Ocean_Depth,
                          data.Proximity_to_Coastline,
                          data.Pre_existing_Disturbance]])

    # Get prediction probability
    if hasattr(model, 'predict_proba'):
        # If model supports probability (e.g., logistic regression, tree-based models)
        prediction_proba = model.predict_proba(features)[0]
        probability = float(prediction_proba[1] if len(prediction_proba) > 1 else prediction_proba[0])
    else:
        # Fallback: use raw prediction
        prediction = model.predict(features)[0]
        probability = float(prediction)

    return {
        "cyclone_prediction": probability,
        "score": probability
    }