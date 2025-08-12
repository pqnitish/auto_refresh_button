import { useEffect, useState } from "react";

import "./App.css";

function App() {
  const [quote, setQuote] = useState({});
  const [loading, setLoading] = useState(false);
  const fetchQuote = async () => {
    setLoading(true);
    try {
      const data = await fetch("https://api.quotable.io/random");
      const jsonData = await data.json();
      //console.log(jsonData);
      setQuote(jsonData);
    } catch (error) {
      console.error("error fetching quote:", error);
    } finally {
      setLoading(false);
    }
  };
  // auto-fetch  every 30 seconds
  useEffect(() => {
    fetchQuote(); // fetch on the first render
    const interval = setInterval(fetchQuote, 3000); // fetch every 30 sec
    return () => clearInterval(interval);
  }, []);
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        Daily Quote Generator
      </h1>
      {loading ? (
        <div style={styles.spinner}></div>
      ) : (
        <>
          <p style={styles.quote}>{quote.content}</p>
          <p style={styles.auther}>{quote.author}</p>
        </>
      )}
      <button onClick={fetchQuote} style={styles.button}>
        Get New Quote
      </button>
    </div>
  );
}
const styles = {
  container: {
    textAlign: "center",
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    borderRadius: "12px",
    background: "#f4f4f4",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
  },
  heading: {
    marginBottom: "20px",
  },
  quote: {
    fontSize: "1.2rem",
    fontStyle: "italic",
  },
  auther: {
    fontWeight: "bold",
    marginTop: "1px",
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  spinner: {
    margin: "20px auto",
    border: "4px solid #ccc",
    borderTop: "4px solid #4CAF50",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    animation: "spin 1s linear infinite",
  },
};

export default App;
