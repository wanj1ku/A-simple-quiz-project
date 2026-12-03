const questions = [
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answers: ["1.var", "2.let", "2.const", "4.static"],
        correct: 2 // Index of "const"
    },
    {
        question: "What does DOM stand for?",
        answers: [
            "1.Document Object Model",
            "2.Data Object Management",
            "3.Digital Ordinance Model",
            "4.Desktop Oriented Mode"
        ],
        correct: 0
    },
    {
        question: "Which method converts a JSON string into a JavaScript object?",
        answers: ["1.JSON.stringify()", "2.JSON.parse()", "3.JSON.object()", "4.JSON.toJS()"],
        correct: 1
    },
    {
        question: "What is the result of typeof null in JavaScript?",
        answers: ["'1.null'", "'2.undefined'", "'3.object'", "'4.number'"],
        correct: 2
    }
];

// 2. Select HTML Elements
const startButton = document.getElementById("start-button");
const questionNumberEl = document.getElementById("question-number");
const questionEl = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-button");
const scoreEl = document.getElementById("score");
const restartButton = document.getElementById("restart-button");
const heading=document.getElementById("heading");

// 3. Quiz State Variables
let currentQuestionIndex = 0;
let score = 0;

// 4. Initial Setup (Hide quiz elements before starting)
function init() {
    questionNumberEl.style.display = "none";
    questionEl.style.display = "none";
    scoreEl.style.display = "none";
    restartButton.style.display = "none";
    answerButtons.forEach(btn => btn.style.display = "none");
}

// 5. Start the Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    
    startButton.style.display = "none";
    scoreEl.style.display = "none";
    restartButton.style.display = "none";
    heading.style.display="none";
    
    questionNumberEl.style.display = "block";
    questionEl.style.display = "block";
    answerButtons.forEach(btn => btn.style.display ="flex");
    
    showQuestion();
}

// 6. Display Current Question & Answers
function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    
    questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionEl.textContent = currentQuestion.question;
    
    answerButtons.forEach((button, index) => {
        button.textContent = currentQuestion.answers[index];
        // Attach click event for each button
        button.onclick = () => selectAnswer(index);
    });
}

// 7. Handle Answer Selection
function selectAnswer(selectedIndex) {
    const correctIndex = questions[currentQuestionIndex].correct;
    
    if (selectedIndex === correctIndex) {
        score++;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// 8. Show Final Score
function showResults() {
    questionNumberEl.style.display = "none";
    questionEl.textContent = "Quiz Completed!";
    answerButtons.forEach(btn => btn.style.display = "none");
    
    scoreEl.textContent = `You scored ${score} out of ${questions.length}!`;
    scoreEl.style.display = "block";
    restartButton.style.display = "inline-block";
}

// 9. Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);

// Run initial setup on page load
init();