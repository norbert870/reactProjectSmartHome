import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logout from "../components/Logout";
import './Home.css';

const Home = () => {
  const [logData, setLogData] = useState(null);
  const userId = parseInt(localStorage.getItem('userId'), 10);

  useEffect(() => {
    if (userId) {
      const fetchLogData = async () => {
        try {
          const response = await fetch(`http://localhost:5000/api/logs/${userId}`);
          const data = await response.json();
          setLogData(data);
        } catch (error) {
          console.error("Błąd podczas pobierania danych:", error);
        }
      };

      fetchLogData();
    } else {
      console.log("Brak userId w localStorage");
    }
  }, [userId]);

  if (!logData) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div>
      <Logout/>
      <div className="home-container">
        <h2>Welcome to Your Smart Home</h2>
        <p className="description">Control your devices, monitor your energy consumption, and more!</p>

        <div className="settings">
          <h2>Current Settings:</h2>
          <div className="settings-card">
            <p className="temp"><strong>Temperature:</strong> {logData.temperature} °C</p>
            <p><strong>Cameras On:</strong> <span className={logData.cameras_on ? "status-on" : "status-off"}>{logData.cameras_on ? "Yes" : "No"}</span></p>
            <p><strong>Alarm On:</strong> <span className={logData.alarm_on ? "status-on" : "status-off"}>{logData.alarm_on ? "Yes" : "No"}</span></p>
            <p><strong>Kitchen Light On:</strong> <span className={logData.kitchen_light_on ? "status-on" : "status-off"}>{logData.kitchen_light_on ? "Yes" : "No"}</span></p>
            <p><strong>Bathroom Light On:</strong> <span className={logData.bathroom_light_on ? "status-on" : "status-off"}>{logData.bathroom_light_on ? "Yes" : "No"}</span></p>
            <p><strong>Livingroom Light On:</strong> <span className={logData.livingroom_light_on ? "status-on" : "status-off"}>{logData.livingroom_light_on ? "Yes" : "No"}</span></p>
          </div>
        </div>
        
        <div className="admin-button">
          <Link to="/admin">
            <button>Admin Panel</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
