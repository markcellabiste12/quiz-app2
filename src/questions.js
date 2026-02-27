export const questions = [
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
    choices: {
      A: "HTML",
      B: "CSS",
      C: "Python",
      D: "HTTP",
    },
    answer: "C",
  },
  {
    id: 3,
    type: "multiple",
    question: "What symbol is used for comments in Python?",
    choices: {
      A: "//",
      B: "<!-- -->",
      C: "#",
      D: "/* */",
    },
    answer: "C",
  },
  {
    id: 4,
    type: "truefalse",
    question: "Boolean data type stores true or false values.",
    choices: {
      A: "True",
      B: "False",
    },
    answer: "A",
  },
  {
    id: 5,
    type: "multiple",
    question: "What is the result of 2 + 3 * 2?",
    choices: {
      A: "10",
      B: "7",
      C: "12",
      D: "8",
    },
    answer: "B",
  },
  {
    id: 6,
    type: "checkbox",
    question: "Which data structures use FIFO and LIFO?",
    choices: {
      A: "Stack",
      B: "Queue",
      C: "Array",
      D: "Tree",
    },
    answer: ["A", "B"], // Stack=LIFO, Queue=FIFO
  },
];