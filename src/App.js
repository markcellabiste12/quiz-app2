import React, { useState, useEffect } from "react";
import { questions } from "./questions";

function App() {
  const [activeTab, setActiveTab] = useState("preview");
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [timeLimit, setTimeLimit] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);

  // Timer effect
  useEffect(() => {
    if (!quizStarted) return;

    if (timeLeft === 0) {
      finishQuiz();
      return;
    }

    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted]);

  const startQuiz = () => {
    setScore(0);
    setCurrent(0);
    setSelected([]);
    setTimeLeft(timeLimit);
    setQuizStarted(true);
  };

  const finishQuiz = () => {
    setQuizStarted(false);
    setCurrent(0);
    alert("Quiz Finished! Score: " + score + "/" + questions.length);
  };

  const handleNext = () => {
    const correctAnswer = questions[current].answer;

    if (Array.isArray(correctAnswer)) {
      if (
        JSON.stringify([...selected].sort()) ===
        JSON.stringify([...correctAnswer].sort())
      ) {
        setScore(score + 1);
      }
    } else {
      if (selected[0] === correctAnswer) {
        setScore(score + 1);
      }
    }

    setSelected([]);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      finishQuiz();
    }
  };

  const handleSelect = (choice) => {
    if (questions[current].type === "checkbox") {
      if (selected.includes(choice)) {
        setSelected(selected.filter((c) => c !== choice));
      } else {
        setSelected([...selected, choice]);
      }
    } else {
      setSelected([choice]);
    }
  };

  // Styling
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-start",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f7f7f7",
    padding: "20px",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "600px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    marginTop: "20px",
  };

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px 5px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontSize: "16px",
  };

  const inputStyle = {
    padding: "5px",
    fontSize: "16px",
    width: "60px",
    marginLeft: "10px",
  };

  return (
    <div style={containerStyle}>
      <h1>Quiz Application</h1>

      {/* TABS */}
      <div>
        <button
          style={buttonStyle}
          onClick={() => setActiveTab("preview")}
        >
          Preview Quiz
        </button>
        <button
          style={buttonStyle}
          onClick={() => setActiveTab("settings")}
        >
          Quiz Settings
        </button>
      </div>

      <div style={cardStyle}>
        {/* PREVIEW */}
        {activeTab === "preview" && (
          <div>
            {!quizStarted ? (
              <button style={buttonStyle} onClick={startQuiz}>
                Start Quiz
              </button>
            ) : (
              <div>
                <h3>Time Left: {timeLeft}s</h3>
                {questions[current] && (
                  <>
                    <h2>{questions[current].question}</h2>
                    {Object.entries(questions[current].choices).map(
                      ([key, value]) => (
                        <div key={key}>
                          <label style={{ fontSize: "16px", display: "block", margin: "5px 0" }}>
                            <input
                              type={
                                questions[current].type === "checkbox"
                                  ? "checkbox"
                                  : "radio"
                              }
                              name="choice"
                              value={key}
                              checked={selected.includes(key)}
                              onChange={() => handleSelect(key)}
                              style={{ marginRight: "10px" }}
                            />
                            {key}. {value}
                          </label>
                        </div>
                      )
                    )}
                  </>
                )}
                <button style={buttonStyle} onClick={handleNext}>
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === "settings" && (
          <div>
            <h2>Timer Settings</h2>
            <label>
              Set Time Limit:
              <input
                type="number"
                value={timeLimit}
                onChange={(e) => setTimeLimit(Number(e.target.value))}
                style={inputStyle}
              />
            </label>
            <p>Timer auto-submits when it reaches 0.</p>

            <hr />

            <h2>Question List</h2>
            {questions.map((q) => (
              <div key={q.id} style={{ margin: "8px 0" }}>
                {q.id}. {q.question}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;