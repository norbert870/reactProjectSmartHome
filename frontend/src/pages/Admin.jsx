import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logout from "../components/Logout";

const Admin = () => {
  const [userId, setUserId] = useState(localStorage.getItem('userId') || '');
  const [temperature, setTemperature] = useState("");
  const [camerasOn, setCamerasOn] = useState(false);
  const [alarmOn, setAlarmOn] = useState(false);
  const [kitchenLightOn, setKitchenLightOn] = useState(false);
  const [bathroomLightOn, setBathroomLightOn] = useState(false);
  const [livingroomLightOn, setLivingroomLightOn] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      navigate("/login");
    }
  }, [userId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!temperature || isNaN(parseFloat(temperature))) {
      setError("Temperatura musi być wypełniona i być liczbą.");
      return;
    }

    const logData = {
      userId: parseInt(localStorage.getItem('userId'), 10),
      temperature: parseFloat(temperature),
      cameras_on: camerasOn,
      alarm_on: alarmOn,
      kitchen_light_on: kitchenLightOn,
      bathroom_light_on: bathroomLightOn,
      livingroom_light_on: livingroomLightOn,
    };

    console.log(logData);

    try {
      const response = await fetch("http://localhost:5000/log", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(logData),
      });

      const result = await response.json();

      if (response.status === 201) {
        setSuccessMessage("Log zapisany pomyślnie!");
        setError("");
      } else {
        setError(result.message || "Coś poszło nie tak.");
      }
    } catch (error) {
      setError("Błąd połączenia z serwerem.");
      console.error(error);
    }
  };

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="admin">
      <Logout />
      <h1>Panel Administracyjny</h1>

      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Temperatura:</label>
          <input
            type="number"
            step="0.1"
            value={temperature || ""}
            onChange={(e) => setTemperature(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Cameras:</label>
          <input
            type="checkbox"
            checked={camerasOn}
            onChange={(e) => setCamerasOn(e.target.checked)}
          />
        </div>

        <div>
          <label>Alarm:</label>
          <input
            type="checkbox"
            checked={alarmOn}
            onChange={(e) => setAlarmOn(e.target.checked)}
          />
        </div>

        <div>
          <label>Kitchen Light:</label>
          <input
            type="checkbox"
            checked={kitchenLightOn}
            onChange={(e) => setKitchenLightOn(e.target.checked)}
          />
        </div>

        <div>
          <label>Bathroom Light:</label>
          <input
            type="checkbox"
            checked={bathroomLightOn}
            onChange={(e) => setBathroomLightOn(e.target.checked)}
          />
        </div>

        <div>
          <label>Livingroom Light:</label>
          <input
            type="checkbox"
            checked={livingroomLightOn}
            onChange={(e) => setLivingroomLightOn(e.target.checked)}
          />
        </div>

        <button type="submit">Zapisz</button>
      </form>

      <button onClick={handleGoHome}>Przejdź do strony głównej</button>
    </div>
  );
};

export default Admin;
