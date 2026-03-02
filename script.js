const questions = [
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Model", "Digital Output Mode", "Desktop Object Manager"],
    answer: 0
  },
  {
    question: "Which keyword declares a variable?",
    options: ["define", "var", "int", "letvar"],
    answer: 1
  },
  {
    question: "Which method selects an element by ID?",
    options: ["querySelector()", "getElementById()", "getElements()", "selectById()"],
    answer: 1
  }
];

let currentQuestion = 0;
let userAnswers = [];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  optionsEl.innerHTML = "";
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");

    button.addEventListener("click", () => {
      userAnswers[currentQuestion] = index;

      document.querySelectorAll(".option-btn")
        .forEach(btn => btn.classList.remove("selected"));

      button.classList.add("selected");
    });

    optionsEl.appendChild(button);
  });

  if (currentQuestion === questions.length - 1) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
  }
}

nextBtn.addEventListener("click", () => {
  if (userAnswers[currentQuestion] == null) {
    alert("Please select an answer");
    return;
  }

  currentQuestion++;
  loadQuestion();
});

submitBtn.addEventListener("click", () => {
  if (userAnswers[currentQuestion] == null) {
    alert("Please select an answer");
    return;
  }

  showReview();
});

function showReview() {
  questionEl.textContent = "Quiz Review";
  optionsEl.innerHTML = "";
  nextBtn.classList.add("hidden");
  submitBtn.classList.add("hidden");

  resultEl.classList.remove("hidden");

  let score = 0;
  resultEl.innerHTML = "";

  questions.forEach((q, index) => {
    const userAnswer = userAnswers[index];
    const correctAnswer = q.answer;

    const reviewDiv = document.createElement("div");
    reviewDiv.classList.add("review-item");

    const questionText = document.createElement("h4");
    questionText.textContent = `Q${index + 1}: ${q.question}`;

    const userText = document.createElement("p");
    userText.textContent = 
      "Your Answer: " + q.options[userAnswer];

    if (userAnswer === correctAnswer) {
      userText.style.color = "green";
      score++;
    } else {
      userText.style.color = "red";

      const correctText = document.createElement("p");
      correctText.textContent = 
        "Correct Answer: " + q.options[correctAnswer];
      correctText.style.color = "green";

      reviewDiv.appendChild(correctText);
    }

    reviewDiv.appendChild(questionText);
    reviewDiv.appendChild(userText);

    resultEl.appendChild(reviewDiv);
  });

  const finalScore = document.createElement("h3");
  finalScore.textContent = `Final Score: ${score} / ${questions.length}`;
  finalScore.style.marginTop = "20px";

  resultEl.prepend(finalScore);
}

loadQuestion();