import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import quizData from "../data/questions";

const Result = () => {
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const storedScore = localStorage.getItem("quizScore");
    if (storedScore) {
      setScore(Number(storedScore));
    }
  }, []);

  const handleReplay = () => {
    localStorage.removeItem("quizScore");
    navigate("/quiz");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>🎉 Quiz Completed!</h2>
        <p>
          Your Score: <strong>{score}</strong> / {quizData.length}
        </p>
        <button onClick={handleReplay} style={styles.button}>
          Replay Quiz
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  card: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  button:{
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: " #2121FF ",
    color: "white",
    cursor: "pointer",
  },
};

export default Result;