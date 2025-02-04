import React, { useState, useEffect } from "react";
import "./SecuritySystem.css";

const SecuritySystem = () => {
  const [alarmStatus, setAlarmStatus] = useState(false); 
  const [cameraStatus, setCameraStatus] = useState(false); 
  const [securityLog, setSecurityLog] = useState([]); 

  useEffect(() => {
    const fetchSecurityStatus = () => {
      setAlarmStatus(false);
      setCameraStatus(true);
      setSecurityLog([
        "System zabezpieczeń uruchomiony.",
        "Kamery aktywowane.",
      ]);
    };

    fetchSecurityStatus();

    
    const interval = setInterval(fetchSecurityStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleAlarm = () => {
    setAlarmStatus(!alarmStatus);
    const logMessage = alarmStatus
      ? "Alarm wyłączony."
      : "Alarm włączony.";
    setSecurityLog((prevLog) => [...prevLog, logMessage]);
  };

  const toggleCameras = () => {
    setCameraStatus(!cameraStatus);
    const logMessage = cameraStatus
      ? "Kamery wyłączone."
      : "Kamery włączone.";
    setSecurityLog((prevLog) => [...prevLog, logMessage]);
  };

  return (
    <div className="security-system">
      <h2>System Zabezpieczeń</h2>
      
      <div className="security-status">
        <h3>Status systemu</h3>
        <p>Alarm: {alarmStatus ? "Włączony" : "Wyłączony"}</p>
        <p>Kamery: {cameraStatus ? "Aktywne" : "Nieaktywne"}</p>
      </div>

      <div className="controls">
        <button onClick={toggleAlarm}>
          {alarmStatus ? "Wyłącz alarm" : "Włącz alarm"}
        </button>
        <button onClick={toggleCameras}>
          {cameraStatus ? "Wyłącz kamery" : "Włącz kamery"}
        </button>
      </div>

      <div className="security-log">
        <h3>Historia zmian</h3>
        <ul>
          {securityLog.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SecuritySystem;
