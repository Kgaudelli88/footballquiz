const quizData = [
  {
    question:
      "On a kickoff if the ball is kicked out of bounds before passing the endzone, where is the ball placed?",
    answer: [
      { text: "20 yardline", correct: false },
      { text: "40 yardline", correct: true },
      { text: "30 yardline", correct: false },
      { text: "25 yardline", correct: false },
    ],
  },

  {
    question: "Who does Justin Jefferson play for?",
    answer: [
      { text: "Rams", correct: false },
      { text: "Lions", correct: false },
      { text: "Bengals", correct: false },
      { text: "Vikings", correct: true },
    ],
  },

  {
    question: "How many points do you get for a touchdown?",
    answer: [
      { text: "3", correct: false },
      { text: "7", correct: false },
      { text: "6", correct: true },
      { text: "1", correct: false },
    ],
  },

  {
    question: "Which player is a RunningBack?",
    answer: [
      { text: "Justin Jefferson", correct: false },
      { text: "Alvin Kamara", correct: true },
      { text: "Amon-Ra St. Brown", correct: false },
      { text: "Tyriq Woolen", correct: false },
    ],
  },

  {
    question: "How many players (both teams) are on the field during the game?",
    answer: [
      { text: "22", correct: true },
      { text: "18", correct: false },
      { text: "20", correct: false },
      { text: "24", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question-container");
const answerButtons = document.getElementById("answer-buttons");
const nextQuestionButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");

let currentQuestionIndex = 0;
let score = 0;


function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  nextQuestionButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = quizData[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo = "." + currentQuestion.question;

  currentQuestion.answer.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    button.addEventListener("click", selectAnswer);
    if (answer.correct) {
    button.dataset.correct = "true";
    }
  });
}

function resetState() {
  nextQuestionButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("incorrect");
    }
    button.disabled = true;
  });
  nextQuestionButton.style.display = "block";
}

function showScore() {
  resetState();

document.getElementById("quiz-container").classList.add("hidden");
document.getElementById("score-container").classList.remove("hidden");
document.getElementById("score").innerText = `You scored ${score} out of ${quizData.length}`;
  nextQuestionButton.innerHTML = "Play Again";
  nextQuestionButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    showQuestion();
  } else {
    showScore();
  }
}

restartButton.addEventListener("click", startGame);
nextQuestionButton.addEventListener("click", () => {
  if (currentQuestionIndex < quizData.length) {
    handleNextButton();
  } else {
    startGame();
  }
});

startGame();
