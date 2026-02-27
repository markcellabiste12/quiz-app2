import React, { useState, useEffect } from "react";

const QuizApp = () => {

  const [questions, setQuestions] = useState([
    {
      id: 1,
      type: "multiple",
      question: "What does CPU stand for?",
      choices: {
        A: "Central Process Unit",
        B: "Central Processing Unit",
        C: "Computer Personal Unit",
        D: "Central Program Utility",
      },
      answer: "B",
    },
    {
      id: 2,
      type: "multiple",
      question: "Which of the following is a programming language?",
      choices: { A: "HTML", B: "CSS", C: "Python", D: "HTTP" },
      answer: "C",
    },
    {
      id: 3,
      type: "multiple",
      question: "What symbol is used for comments in Python?",
      choices: { A: "//", B: "<!-- -->", C: "#", D: "/* */" },
      answer: "C",
    },
    {
      id: 4,
      type: "truefalse",
      question: "Boolean data type stores true or false values.",
      choices: { A: "True", B: "False" },
      answer: "A",
    },
    {
      id: 5,
      type: "multiple",
      question: "What is the result of 2 + 3 * 2?",
      choices: { A: "10", B: "7", C: "12", D: "8" },
      answer: "B",
    },
    {
      id: 6,
      type: "multiple",
      question: "Which keyword defines a function in Python?",
      choices: { A: "func", B: "function", C: "define", D: "def" },
      answer: "D",
    },
    {
      id: 7,
      type: "multiple",
      question: "What does OOP stand for?",
      choices: {
        A: "Object Oriented Programming",
        B: "Open Object Protocol",
        C: "Operational Object Process",
        D: "Ordered Output Program",
      },
      answer: "A",
    },
    {
      id: 8,
      type: "multiple",
      question: "Which loop is guaranteed to execute at least once?",
      choices: { A: "for", B: "while", C: "do-while", D: "foreach" },
      answer: "C",
    },
    {
      id: 9,
      type: "multiple",
      question: "Which symbol is used for equality comparison in most languages?",
      choices: { A: "=", B: "==", C: "===", D: "!=" },
      answer: "B",
    },
    {
      id: 10,
      type: "multiple",
      question: "What does IDE stand for?",
      choices: {
        A: "Integrated Development Environment",
        B: "Internal Design Engine",
        C: "Integrated Debug Editor",
        D: "Independent Development Environment",
      },
      answer: "A",
    },
    {
      id: 11,
      type: "checkbox",
      question: "Which data structures use FIFO and LIFO?",
      choices: { A: "Stack", B: "Queue", C: "Array", D: "Tree" },
      answer: ["B", "C"],
    },
    {
      id: 12,
      type: "multiple",
      question: "Which keyword is used to create a class in Python?",
      choices: { A: "object", B: "class", C: "struct", D: "define" },
      answer: "B",
    },
    {
      id: 13,
      type: "multiple",
      question: "Which operator is used for logical AND?",
      choices: { A: "&", B: "&&", C: "|", D: "!" },
      answer: "B",
    },
  ]);

  
  const [activeTab, setActiveTab] = useState("preview");
  const [screen, setScreen] = useState("home");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [highestScore, setHighestScore] = useState(0);
  const [timerMinutes, setTimerMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(null);
  const [isTimerActive, setIsTimerActive] = useState(false);
  

  const [editingQuestion, setEditingQuestion] = useState(null);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [formData, setFormData] = useState({
    type: "multiple",
    question: "",
    choices: { A: "", B: "", C: "", D: "" },
    answer: "",
  });


  useEffect(() => {
    let interval = null;
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerActive) {
      finishQuiz();
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = () => {
    setAnswers({});
    setCurrent(0);
    setScreen("quiz");
    setTimeLeft(timerMinutes * 60);
    setIsTimerActive(true);
  };

  const handleSelect = (qId, value) => {
    const q = questions.find((q) => q.id === qId);

    if (q.type === "checkbox") {
      const existing = answers[qId] || [];
      let updated;
      if (existing.includes(value)) {
        updated = existing.filter((v) => v !== value);
      } else {
        updated = [...existing, value];
      }
      setAnswers({ ...answers, [qId]: updated });
    } else {
      setAnswers({ ...answers, [qId]: value });
    }
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      const userAnswer = answers[q.id];
      if (q.type === "checkbox") {
        if (
          Array.isArray(userAnswer) &&
          userAnswer.length === q.answer.length &&
          userAnswer.every((a) => q.answer.includes(a))
        ) {
          score++;
        }
      } else {
        if (userAnswer === q.answer) score++;
      }
    });
    return score;
  };

  const finishQuiz = () => {
    setIsTimerActive(false);
    const score = calculateScore();
    if (score > highestScore) {
      setHighestScore(score);
    }
    setScreen("results");
  };


  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setFormData({
      type: "multiple",
      question: "",
      choices: { A: "", B: "", C: "", D: "" },
      answer: "",
    });
    setShowQuestionForm(true);
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question.id);
    setFormData({
      type: question.type,
      question: question.question,
      choices: { ...question.choices },
      answer: Array.isArray(question.answer) ? question.answer.join(",") : question.answer,
    });
    setShowQuestionForm(true);
  };

  const handleDeleteQuestion = (id) => {
    if (confirm("Are you sure you want to delete this question?")) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  const handleSaveQuestion = () => {
    if (!formData.question.trim()) {
      alert("Please enter a question");
      return;
    }

    const newQuestion = {
      id: editingQuestion || Date.now(),
      type: formData.type,
      question: formData.question,
      choices: { ...formData.choices },
      answer: formData.type === "checkbox" 
        ? formData.answer.split(",").map(a => a.trim()).filter(a => a)
        : formData.answer,
    };

    if (editingQuestion) {
      setQuestions(questions.map((q) => (q.id === editingQuestion ? newQuestion : q)));
    } else {
      setQuestions([...questions, newQuestion]);
    }

    setShowQuestionForm(false);
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleChoiceChange = (key, value) => {
    setFormData({
      ...formData,
      choices: { ...formData.choices, [key]: value },
    });
  };

  const q = questions[current];

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab("preview")}
          className={`px-6 py-3 font-semibold ${
            activeTab === "preview"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Preview Quiz
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`px-6 py-3 font-semibold ${
            activeTab === "settings"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600"
          }`}
        >
          Quiz Settings
        </button>
      </div>

      {/* Preview Quiz Tab */}
      {activeTab === "preview" && (
        <div className="text-center">
          {screen === "home" && (
            <div>
              <h1 className="text-2xl font-bold mb-4">Quiz App</h1>
              <p className="mb-4">Time Limit: {timerMinutes} minutes</p>
              <button
                onClick={handleStart}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Start Quiz
              </button>
            </div>
          )}

          {screen === "quiz" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  Question {current + 1} of {questions.length}
                </h2>
                <div className="text-xl font-bold text-red-600">
                  Time Left: {formatTime(timeLeft)}
                </div>
              </div>

              <p className="mb-4 text-left">{q.question}</p>

              <div className="flex flex-col items-start space-y-2">
                {Object.entries(q.choices).map(([key, val]) => (
                  <label key={key} className="flex items-center space-x-2">
                    {q.type === "checkbox" ? (
                      <input
                        type="checkbox"
                        checked={answers[q.id]?.includes(key) || false}
                        onChange={() => handleSelect(q.id, key)}
                      />
                    ) : (
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        checked={answers[q.id] === key}
                        onChange={() => handleSelect(q.id, key)}
                      />
                    )}
                    <span>
                      {key}. {val}
                    </span>
                  </label>
                ))}
              </div>

              <div className="flex justify-between mt-6">
                <button
                  disabled={current === 0}
                  className="px-4 py-2 bg-gray-400 text-white rounded disabled:opacity-50"
                  onClick={() => setCurrent(current - 1)}
                >
                  Previous
                </button>

                {current < questions.length - 1 ? (
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                    onClick={() => setCurrent(current + 1)}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    onClick={finishQuiz}
                  >
                    Finish
                  </button>
                )}
              </div>
            </div>
          )}

          {screen === "results" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Quiz Results</h2>
              <p className="mb-2">Your Score: {calculateScore()} / {questions.length}</p>
              <p className="mb-4">Highest Score (this session): {highestScore}</p>

              <button
                onClick={handleStart}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Retry Quiz
              </button>
            </div>
          )}
        </div>
      )}

      {/* Quiz Settings Tab */}
      {activeTab === "settings" && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Quiz Settings</h2>

          {/* Timer Settings */}
          <div className="mb-8 p-4 border rounded">
            <h3 className="text-lg font-semibold mb-3">Timer Settings</h3>
            <div className="flex items-center space-x-4">
              <label className="font-medium">Quiz Duration (minutes):</label>
              <input
                type="number"
                min="1"
                value={timerMinutes}
                onChange={(e) => setTimerMinutes(parseInt(e.target.value) || 1)}
                className="px-3 py-2 border rounded w-24"
              />
            </div>
          </div>

          {/* Question List */}
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-lg font-semibold">Questions</h3>
            <button
              onClick={handleAddQuestion}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Add Question
            </button>
          </div>

          {/* Question Items */}
          <div className="space-y-3">
            {questions.map((question, index) => (
              <div key={question.id} className="p-4 border rounded flex justify-between items-start">
                <div className="flex-1">
                  <div className="font-semibold mb-1">
                    Question {index + 1}: {question.question}
                  </div>
                  <div className="text-sm text-gray-600">
                    Type: {question.type === "checkbox" ? "Multiple Select" : question.type === "truefalse" ? "True/False" : "Multiple Choice"}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditQuestion(question)}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteQuestion(question.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Question Form Modal */}
          {showQuestionForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
                <h3 className="text-xl font-bold mb-4">
                  {editingQuestion ? "Edit Question" : "Add Question"}
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block font-medium mb-2">Question Type:</label>
                    <select
                      value={formData.type}
                      onChange={(e) => handleFormChange("type", e.target.value)}
                      className="w-full px-3 py-2 border rounded"
                    >
                      <option value="multiple">Multiple Choice</option>
                      <option value="truefalse">True/False</option>
                      <option value="checkbox">Multiple Select</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-medium mb-2">Question:</label>
                    <input
                      type="text"
                      value={formData.question}
                      onChange={(e) => handleFormChange("question", e.target.value)}
                      className="w-full px-3 py-2 border rounded"
                      placeholder="Enter your question"
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-2">Choices:</label>
                    {formData.type === "truefalse" ? (
                      <div className="space-y-2">
                        <div className="px-3 py-2 border rounded bg-gray-50">A: True</div>
                        <div className="px-3 py-2 border rounded bg-gray-50">B: False</div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {Object.keys(formData.choices).map((key) => (
                          <div key={key} className="flex items-center space-x-2">
                            <span className="font-medium">{key}:</span>
                            <input
                              type="text"
                              value={formData.choices[key]}
                              onChange={(e) => handleChoiceChange(key, e.target.value)}
                              className="flex-1 px-3 py-2 border rounded"
                              placeholder={`Choice ${key}`}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium mb-2">
                      Correct Answer {formData.type === "checkbox" ? "(comma-separated, e.g., A,B)" : ""}:
                    </label>
                    <input
                      type="text"
                      value={formData.answer}
                      onChange={(e) => handleFormChange("answer", e.target.value)}
                      className="w-full px-3 py-2 border rounded"
                      placeholder={formData.type === "checkbox" ? "e.g., A,B" : "e.g., A"}
                    />
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      onClick={() => setShowQuestionForm(false)}
                      className="px-4 py-2 bg-gray-400 text-white rounded"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveQuestion}
                      className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizApp;