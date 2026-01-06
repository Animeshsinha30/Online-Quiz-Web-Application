// Quiz questions
var questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "HyperText and links Markup Language",
            "None of the above"
        ],
        correct: 0
    },
    {
        question: "What is the correct way to declare a variable in JavaScript?",
        options: [
            "var myVariable;",
            "variable myVariable;",
            "v myVariable;",
            "declare myVariable;"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correct: 2
    },
    {
        question: "Which method is used to add an element at the end of an array in JavaScript?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 1
    }
];

// Variables
var currentQuestion = 0;
var score = 0;
var selectedAnswer = null;

// Get elements
var startScreen = document.getElementById('startScreen');
var quizScreen = document.getElementById('quizScreen');
var resultScreen = document.getElementById('resultScreen');
var startBtn = document.getElementById('startBtn');
var nextBtn = document.getElementById('nextBtn');
var restartBtn = document.getElementById('restartBtn');
var questionText = document.getElementById('questionText');
var optionsContainer = document.getElementById('optionsContainer');
var progressFill = document.getElementById('progressFill');
var progressText = document.getElementById('progressText');
var scoreNumber = document.getElementById('scoreNumber');
var scorePercentage = document.getElementById('scorePercentage');
var totalQuestions = document.getElementById('totalQuestions');
var correctAnswers = document.getElementById('correctAnswers');
var wrongAnswers = document.getElementById('wrongAnswers');

// Start quiz button
startBtn.addEventListener('click', startQuiz);

// Next button
nextBtn.addEventListener('click', nextQuestion);

// Restart button
restartBtn.addEventListener('click', restartQuiz);

// Start quiz function
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    
    showQuestion();
}

// Show question function
function showQuestion() {
    var q = questions[currentQuestion];
    questionText.textContent = q.question;
    
    optionsContainer.innerHTML = '';
    selectedAnswer = null;
    nextBtn.disabled = true;
    
    for (var i = 0; i < q.options.length; i++) {
        var optionBtn = document.createElement('button');
        optionBtn.className = 'option';
        optionBtn.textContent = q.options[i];
        optionBtn.onclick = function(index) {
            return function() {
                selectOption(index);
            };
        }(i);
        optionsContainer.appendChild(optionBtn);
    }
    
    updateProgress();
}

// Select option function
function selectOption(index) {
    selectedAnswer = index;
    var options = document.querySelectorAll('.option');
    
    for (var i = 0; i < options.length; i++) {
        options[i].classList.remove('selected');
    }
    
    options[index].classList.add('selected');
    nextBtn.disabled = false;
}

// Next question function
function nextQuestion() {
    if (selectedAnswer !== null) {
        if (selectedAnswer === questions[currentQuestion].correct) {
            score++;
        }
    }
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Update progress function
function updateProgress() {
    var progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + questions.length;
}

// Show results function
function showResults() {
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    
    var percentage = Math.round((score / questions.length) * 100);
    
    scoreNumber.textContent = score;
    totalQuestions.textContent = questions.length;
    correctAnswers.textContent = score;
    wrongAnswers.textContent = questions.length - score;
    scorePercentage.textContent = percentage + '%';
}

// Restart quiz function
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    
    resultScreen.style.display = 'none';
    startScreen.style.display = 'block';
}
