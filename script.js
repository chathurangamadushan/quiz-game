"use strict";

const QUIZ_TIME = 15;
const BEST_SCORE_KEY = "quizNovaBestScore";
const THEME_KEY = "quizNovaTheme";

const quizQuestions = [
  {
    category: "Geography",
    difficulty: "Easy",
    question: "What is the capital city of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false }
    ]
  },
  {
    category: "Science",
    difficulty: "Easy",
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false }
    ]
  },
  {
    category: "Geography",
    difficulty: "Medium",
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true }
    ]
  },
  {
    category: "Technology",
    difficulty: "Easy",
    question: "Which of these is not a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false }
    ]
  },
  {
    category: "Science",
    difficulty: "Medium",
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false }
    ]
  },
  {
    category: "Technology",
    difficulty: "Medium",
    question: "What does HTML stand for?",
    answers: [
      {
        text: "HyperText Markup Language",
        correct: true
      },
      {
        text: "HighText Machine Language",
        correct: false
      },
      {
        text: "Hyper Transfer Main Language",
        correct: false
      },
      {
        text: "Home Tool Markup Language",
        correct: false
      }
    ]
  },
  {
    category: "Mathematics",
    difficulty: "Easy",
    question: "What is the square root of 144?",
    answers: [
      { text: "10", correct: false },
      { text: "11", correct: false },
      { text: "12", correct: true },
      { text: "14", correct: false }
    ]
  },
  {
    category: "General Knowledge",
    difficulty: "Medium",
    question: "Which animal is known as the largest land animal?",
    answers: [
      { text: "Giraffe", correct: false },
      { text: "Hippopotamus", correct: false },
      { text: "African Elephant", correct: true },
      { text: "Rhinoceros", correct: false }
    ]
  }
];

/* DOM elements */

const htmlElement = document.documentElement;

const screens = document.querySelectorAll(".screen");

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
const homeButton = document.getElementById("homeButton");
const nextButton = document.getElementById("nextButton");

const questionCountDisplay =
  document.getElementById("questionCountDisplay");

const startBestScore =
  document.getElementById("startBestScore");

const currentQuestion =
  document.getElementById("currentQuestion");

const totalQuestions =
  document.getElementById("totalQuestions");

const scoreElement =
  document.getElementById("score");

const categoryLabel =
  document.getElementById("categoryLabel");

const difficultyLabel =
  document.getElementById("difficultyLabel");

const questionNumberText =
  document.getElementById("questionNumberText");

const questionText =
  document.getElementById("questionText");

const answersContainer =
  document.getElementById("answersContainer");

const timerElement =
  document.getElementById("timer");

const timerBox =
  document.getElementById("timerBox");

const timerProgress =
  document.getElementById("timerProgress");

const questionProgress =
  document.getElementById("questionProgress");

const feedbackBox =
  document.getElementById("feedbackBox");

const feedbackIcon =
  document.getElementById("feedbackIcon");

const feedbackTitle =
  document.getElementById("feedbackTitle");

const feedbackText =
  document.getElementById("feedbackText");

const scoreCircle =
  document.getElementById("scoreCircle");

const percentageScore =
  document.getElementById("percentageScore");

const resultTitle =
  document.getElementById("resultTitle");

const resultMessage =
  document.getElementById("resultMessage");

const finalScore =
  document.getElementById("finalScore");

const maximumScore =
  document.getElementById("maximumScore");

const incorrectScore =
  document.getElementById("incorrectScore");

const bestScore =
  document.getElementById("bestScore");

const newRecordMessage =
  document.getElementById("newRecordMessage");

const themeButton =
  document.getElementById("themeButton");

const themeIcon =
  document.getElementById("themeIcon");

/* Quiz state */

let activeQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

let timerId = null;
let timeRemaining = QUIZ_TIME;

/* General helpers */

function showScreen(screen) {
  screens.forEach((item) => {
    item.classList.remove("active");
  });

  screen.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function shuffleArray(items) {
  const shuffledItems = [...items];

  for (
    let index = shuffledItems.length - 1;
    index > 0;
    index--
  ) {
    const randomIndex = Math.floor(
      Math.random() * (index + 1)
    );

    [
      shuffledItems[index],
      shuffledItems[randomIndex]
    ] = [
      shuffledItems[randomIndex],
      shuffledItems[index]
    ];
  }

  return shuffledItems;
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;

  return element.innerHTML;
}

function getBestScore() {
  try {
    return Number(
      localStorage.getItem(BEST_SCORE_KEY)
    ) || 0;
  } catch (error) {
    return 0;
  }
}

function saveBestScore(value) {
  try {
    localStorage.setItem(
      BEST_SCORE_KEY,
      String(value)
    );
  } catch (error) {
    console.warn("Unable to save the highest score.");
  }
}

function updateStartStatistics() {
  const total = quizQuestions.length;
  const savedBestScore = getBestScore();

  questionCountDisplay.textContent =
    `${total} Questions`;

  startBestScore.textContent =
    `${savedBestScore} / ${total}`;
}

/* Start quiz */

function startQuiz() {
  clearInterval(timerId);

  activeQuestions = shuffleArray(
    quizQuestions
  );

  currentQuestionIndex = 0;
  score = 0;
  answersDisabled = false;

  scoreElement.textContent = "0";
  totalQuestions.textContent =
    activeQuestions.length;

  maximumScore.textContent =
    activeQuestions.length;

  showScreen(quizScreen);
  showQuestion();
}

/* Display question */

function showQuestion() {
  clearInterval(timerId);

  answersDisabled = false;

  feedbackBox.hidden = true;
  feedbackBox.className = "feedback-box";

  nextButton.hidden = true;

  const question =
    activeQuestions[currentQuestionIndex];

  const displayedQuestionNumber =
    currentQuestionIndex + 1;

  currentQuestion.textContent =
    displayedQuestionNumber;

  questionNumberText.textContent =
    String(displayedQuestionNumber).padStart(
      2,
      "0"
    );

  categoryLabel.textContent =
    question.category;

  difficultyLabel.textContent =
    question.difficulty;

  questionText.textContent =
    question.question;

  const progressPercentage =
    (displayedQuestionNumber /
      activeQuestions.length) *
    100;

  questionProgress.style.width =
    `${progressPercentage}%`;

  answersContainer.innerHTML = "";

  const shuffledAnswers =
    shuffleArray(question.answers);

  shuffledAnswers.forEach((answer, index) => {
    const answerButton =
      document.createElement("button");

    answerButton.type = "button";
    answerButton.className = "answer-button";

    answerButton.dataset.correct =
      String(answer.correct);

    answerButton.innerHTML = `
      <span class="answer-letter">
        ${String.fromCharCode(65 + index)}
      </span>

      <span class="answer-text">
        ${escapeHtml(answer.text)}
      </span>
    `;

    answerButton.addEventListener(
      "click",
      selectAnswer
    );

    answersContainer.appendChild(
      answerButton
    );
  });

  startTimer();
}

/* Timer */

function startTimer() {
  timeRemaining = QUIZ_TIME;

  updateTimerDisplay();

  timerId = setInterval(() => {
    timeRemaining--;

    updateTimerDisplay();

    if (timeRemaining <= 0) {
      clearInterval(timerId);
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerDisplay() {
  timerElement.textContent =
    timeRemaining;

  const timerPercentage =
    (timeRemaining / QUIZ_TIME) * 100;

  timerProgress.style.width =
    `${timerPercentage}%`;

  timerBox.classList.toggle(
    "warning",
    timeRemaining <= 5
  );
}

function handleTimeOut() {
  if (answersDisabled) {
    return;
  }

  answersDisabled = true;

  revealAnswers();

  displayFeedback({
    correct: false,
    timedOut: true
  });

  showNextButton();
}

/* Answer selection */

function selectAnswer(event) {
  if (answersDisabled) {
    return;
  }

  answersDisabled = true;

  clearInterval(timerId);

  const selectedButton =
    event.currentTarget;

  const isCorrect =
    selectedButton.dataset.correct === "true";

  revealAnswers(selectedButton);

  if (isCorrect) {
    score++;
    scoreElement.textContent = score;
  }

  displayFeedback({
    correct: isCorrect,
    timedOut: false
  });

  showNextButton();
}

function revealAnswers(selectedButton = null) {
  const answerButtons =
    answersContainer.querySelectorAll(
      ".answer-button"
    );

  answerButtons.forEach((button) => {
    button.disabled = true;

    const isCorrect =
      button.dataset.correct === "true";

    if (isCorrect) {
      button.classList.add("correct");
    }

    if (
      selectedButton &&
      button === selectedButton &&
      !isCorrect
    ) {
      button.classList.add("incorrect");
    }
  });
}

function displayFeedback({
  correct,
  timedOut
}) {
  feedbackBox.hidden = false;

  if (correct) {
    feedbackBox.classList.add(
      "correct-feedback"
    );

    feedbackIcon.textContent = "✓";
    feedbackTitle.textContent =
      "Correct answer";

    feedbackText.textContent =
      "Excellent work. You selected the correct answer.";

    return;
  }

  feedbackBox.classList.add(
    "incorrect-feedback"
  );

  feedbackIcon.textContent = timedOut
    ? "⏱"
    : "×";

  feedbackTitle.textContent = timedOut
    ? "Time is over"
    : "Incorrect answer";

  feedbackText.textContent = timedOut
    ? "The time limit ended. The correct answer is highlighted."
    : "That was not the correct answer. The correct option is highlighted.";
}

function showNextButton() {
  nextButton.hidden = false;

  const isLastQuestion =
    currentQuestionIndex ===
    activeQuestions.length - 1;

  nextButton.innerHTML = isLastQuestion
    ? `View results <span>→</span>`
    : `Next question <span>→</span>`;
}

/* Next question */

function moveToNextQuestion() {
  if (!answersDisabled) {
    return;
  }

  currentQuestionIndex++;

  if (
    currentQuestionIndex <
    activeQuestions.length
  ) {
    showQuestion();
  } else {
    showResults();
  }
}

/* Results */

function showResults() {
  clearInterval(timerId);

  const totalQuestionsCount =
    activeQuestions.length;

  const percentage = Math.round(
    (score / totalQuestionsCount) * 100
  );

  const previousBestScore =
    getBestScore();

  const isNewRecord =
    score > previousBestScore;

  if (isNewRecord) {
    saveBestScore(score);
  }

  const updatedBestScore =
    Math.max(score, previousBestScore);

  finalScore.textContent = score;

  incorrectScore.textContent =
    totalQuestionsCount - score;

  bestScore.textContent =
    `${updatedBestScore} / ${totalQuestionsCount}`;

  percentageScore.textContent =
    `${percentage}%`;

  scoreCircle.style.setProperty(
    "--result-percent",
    `${percentage}%`
  );

  newRecordMessage.hidden =
    !isNewRecord;

  setResultMessage(percentage);

  updateStartStatistics();
  showScreen(resultScreen);
}

function setResultMessage(percentage) {
  if (percentage === 100) {
    resultTitle.textContent =
      "Perfect score!";

    resultMessage.textContent =
      "Outstanding work. You answered every question correctly.";

    return;
  }

  if (percentage >= 80) {
    resultTitle.textContent =
      "Excellent work!";

    resultMessage.textContent =
      "You have a strong understanding of these topics.";

    return;
  }

  if (percentage >= 60) {
    resultTitle.textContent =
      "Good effort!";

    resultMessage.textContent =
      "You performed well. A little more practice can improve your score.";

    return;
  }

  if (percentage >= 40) {
    resultTitle.textContent =
      "Nice attempt!";

    resultMessage.textContent =
      "You are making progress. Try the quiz again to improve.";

    return;
  }

  resultTitle.textContent =
    "Keep learning!";

  resultMessage.textContent =
    "Every attempt helps you learn. Review the topics and try again.";
}

/* Keyboard controls */

document.addEventListener("keydown", (event) => {
  if (!quizScreen.classList.contains("active")) {
    return;
  }

  if (
    !answersDisabled &&
    ["1", "2", "3", "4"].includes(event.key)
  ) {
    const answerIndex =
      Number(event.key) - 1;

    const answerButtons =
      answersContainer.querySelectorAll(
        ".answer-button"
      );

    if (answerButtons[answerIndex]) {
      answerButtons[answerIndex].click();
    }
  }

  if (
    answersDisabled &&
    event.key === "Enter"
  ) {
    moveToNextQuestion();
  }
});

/* Theme */

function applyTheme(theme) {
  const selectedTheme =
    theme === "light"
      ? "light"
      : "dark";

  htmlElement.setAttribute(
    "data-theme",
    selectedTheme
  );

  themeIcon.textContent =
    selectedTheme === "dark"
      ? "☀"
      : "☾";

  try {
    localStorage.setItem(
      THEME_KEY,
      selectedTheme
    );
  } catch (error) {
    console.warn("Unable to save the theme.");
  }
}

function restoreTheme() {
  let savedTheme = null;

  try {
    savedTheme =
      localStorage.getItem(THEME_KEY);
  } catch (error) {
    savedTheme = null;
  }

  if (savedTheme) {
    applyTheme(savedTheme);
    return;
  }

  const prefersDarkMode =
    window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

  applyTheme(
    prefersDarkMode
      ? "dark"
      : "light"
  );
}

/* Event listeners */

startButton.addEventListener(
  "click",
  startQuiz
);

restartButton.addEventListener(
  "click",
  startQuiz
);

nextButton.addEventListener(
  "click",
  moveToNextQuestion
);

homeButton.addEventListener("click", () => {
  clearInterval(timerId);

  updateStartStatistics();
  showScreen(startScreen);
});

themeButton.addEventListener("click", () => {
  const currentTheme =
    htmlElement.getAttribute(
      "data-theme"
    );

  applyTheme(
    currentTheme === "dark"
      ? "light"
      : "dark"
  );
});

/* Initialize */

restoreTheme();
updateStartStatistics();

totalQuestions.textContent =
  quizQuestions.length;

maximumScore.textContent =
  quizQuestions.length;