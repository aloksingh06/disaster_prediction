import streamlit as st
import pickle
import numpy as np

# Load the trained model
model = pickle.load(open("cyclone_model.pkl", "rb"))

st.set_page_config(page_title="Cyclone Prediction App", page_icon="🌪")

st.title("🌪 Cyclone Prediction System")
st.write("Enter environmental parameters to predict whether a cyclone will form.")

# Input fields
Sea_Surface_Temperature = st.number_input("🌡 Sea Surface Temperature (°C)", min_value=0.0, step=0.1)
Atmospheric_Pressure = st.number_input("🌬 Atmospheric Pressure (hPa)", min_value=1005.0, max_value=1010.0, step=0.1)
Humidity = st.number_input("💧 Humidity (%)", min_value=0.0, max_value=100.0, step=0.1)
Wind_Shear = st.number_input("🌪 Wind Shear", min_value=0.0, step=0.1)
Vorticity = st.number_input("🌀 Vorticity", min_value=0.0, format="%.6f")
Latitude = st.number_input("📍 Latitude (°)", min_value=-90.0, max_value=90.0, step=0.1)
Ocean_Depth = st.number_input("🌊 Ocean Depth (meters)", min_value=0.0, step=1.0)
Proximity_to_Coastline = st.number_input("🏖 Proximity to Coastline (scaled)", min_value=0.0, step=0.01)
Pre_existing_Disturbance = st.selectbox("⚠ Pre-existing Disturbance?", [0, 1])

# Predict button
if st.button("Predict Cyclone Formation"):
    # Arrange input in correct order as in training
    input_features = np.array([[Sea_Surface_Temperature,
                                Atmospheric_Pressure,
                                Humidity,
                                Wind_Shear,
                                Vorticity,
                                Latitude,
                                Ocean_Depth,
                                Proximity_to_Coastline,
                                Pre_existing_Disturbance]])

    prediction = model.predict(input_features)[0]

    if prediction == 1:
        st.success("✅ Cyclone is likely to form!")
    else:
        st.warning("❌ No cyclone expected.")
