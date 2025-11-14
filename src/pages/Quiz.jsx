import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import quizData from "../data/questions";

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  const question = quizData[currentQuestion];

  const handleAnswerClick = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === question.correct) {
      setScore(score + 1);
    }

    setSelectedAnswer("");

    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const finalScore = score + (selectedAnswer === question.correct ? 1 : 0);
      localStorage.setItem("quizScore", finalScore);
      navigate("/result");
    }
  };

  return (
    <div className="quiz-container" style={styles.container}>
      <div className="card" style={styles.card}>
        <h2>{question.question}</h2>
        <div style={styles.answers}>
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(answer)}
              style={{
                ...styles.button,
                backgroundColor:
                  selectedAnswer === answer ? "#b0ddf9ff" : "#f0f0f0",
              }}
            >
              {answer}
            </button>
          ))}
        </div>

        <button onClick={handleNextQuestion} style={styles.nextButton}>
          Next Question
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#fafafa",
  },
  card: {
    width: "400px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "white",
    textAlign: "center",
  },
  answers: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "20px",
  },
  button: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  nextButton: {
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: " #2121FF ",
    color: "white",
    cursor: "pointer",
  },
};

export default Quiz;
