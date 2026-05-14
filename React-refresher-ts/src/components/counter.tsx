import * as React from "react";

function Counter({playerName} : {playerName: string}) {
  const [count, setCount] = React.useState<number>(0);

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    borderRadius: "8px",
    backgroundColor: "#03033e",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    maxWidth: "280px",
    margin: "2rem auto",
    fontFamily: "Arial, sans-serif",
  };

  const buttonStyle: React.CSSProperties = {
    padding: "0.75rem 1.5rem",
    margin: "0.5rem",
    fontSize: "1rem",
    fontWeight: "bold",
    border: "none",
    borderRadius: "4px",
    backgroundColor: "#022953",
    color: "white",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  const headingStyle: React.CSSProperties = {
    fontSize: "1.5rem",
    margin: "1.5rem 0",
    color: "#680b0b",
  };

  return (
    <div style={containerStyle}>
        <h3 style={headingStyle}>{playerName}</h3>
      <button 
        onClick={() => setCount(count + 1)}
        style={buttonStyle}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#007bff")}
      >
        Increment
      </button>
      <h3 style={headingStyle}>Count is {count}</h3>
      <button 
        onClick={() => setCount(count - 1)}
        style={buttonStyle}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#007bff")}
      >
        Decrement
      </button>
    </div>
  );
}

export default Counter;