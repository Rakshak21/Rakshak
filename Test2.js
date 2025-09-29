import React, { useState, useEffect } from "react";

function TimerIndicator({ theme }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCount((c) => c + 1), 1000);
    return () => clearInterval(interval);
  }, []);


  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        borderRadius: "4px",
        backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
        color: theme === "light" ? "#333" : "#f0f0f0",
      }}
    >
      <h3>Timer Indicator</h3>
      <p>Seconds elapsed: {count}</p>
      <div
        style={{
          width: "50px",
          height: "50px",
          margin: "auto",
          borderRadius: "50%",
        }}
      ></div>
    </div>
  );
}

export default function Timer() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const appStyles = {
    height: "60vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme === "light" ? "#ffffff" : "#121212",
    color: theme === "light" ? "#000000" : "#ffffff",
    transition: "all 0.3s ease",
  };

  return (
    <div style={appStyles}>
      <h1>Theme changer</h1>
      <button
        onClick={toggleTheme}
        style={{
          padding: "20px 30px",
          borderRadius: "75px",
          border: "none",
          cursor: "pointer",
          backgroundColor: theme === "light" ? "#222" : "#eee",
          color: theme === "light" ? "#fff" : "#000",
        }}
      >
        Toggle to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      {/* Pass theme to children */}
      <TimerIndicator theme={theme} />
    </div>
  );
}