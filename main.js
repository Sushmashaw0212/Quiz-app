document.addEventListener('DOMContentLoaded', () => {

  const questions = [
    {
      question: "How to inject a Spring bean into domain objects?",
      answers: [
        { text: "Java Based", correct: false },
        { text: "XML Based", correct: false },
        { text: "AspectJ", correct: false },
        { text: "AOP", correct: true },
      ]
    },
    {
      question: "What does the @SpringBootApplication annotation do?",
      answers: [
        { text: "Enables JDBC", correct: false },
        { text: "Configures a web application", correct: false },
        { text: "Declares a configuration class", correct: true },
        { text: "Starts a Spring context", correct: false },
      ]
    },
    {
      question: "How does Spring Boot handle configuration?",
      answers: [
        { text: "Through YAML files", correct: false },
        { text: "Through properties files", correct: true },
        { text: "Through XML files", correct: false },
        { text: "Manually via code", correct: false },
      ]
    },
    {
      question: "What embedded servers does Spring Boot support?",
      answers: [
        { text: "Jetty", correct: false },
        { text: "Tomcat", correct: true },
        { text: "Undertow", correct: false },
        { text: "Netty", correct: false },
      ]
    }
  ];

  const questionElement = document.getElementById('questions');
  const answerButtons = document.getElementById('answer-buttons');
  const nextButton = document.getElementById('next-btn');

  let currentQuestionIndex = 0;
  let score = 0;

  function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
  }

  function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
      const button = document.createElement("button");
      button.innerHTML = answer.text;
      button.classList.add("btn");
      answerButtons.appendChild(button);
      if (answer.correct) {
        button.dataset.correct = answer.correct;
      }
      button.addEventListener("click", selectAnswer);
    });
  }

  function resetState() {
    nextButton.style.display = "none";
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

    Array.from(answerButtons.children).forEach(button => {
      if (button.dataset.correct === "true") {
        button.classList.add("correct");
      }
      button.disabled = true;
    });

    nextButton.style.display = "block";
  }

  function showScore() {
    resetState();
    questionElement.innerHTML = `🎯 You scored <b>${score}</b> out of <b>${questions.length}</b>!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
  }

  function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  }

  nextButton.addEventListener("click", () => {
    if (nextButton.innerHTML === "Play Again") {
      startQuiz();
    } else {
      handleNextButton();
    }
  });

  startQuiz();
});
