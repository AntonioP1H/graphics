const questions = [
    {
        question: "Which of these was an early video game created in 1958?",
        answers: [
            { text: "Tennis for Two", correct: true },
            { text: "Pong", correct: false },
            { text: "Super Mario Bros", correct: false },
            { text: "Fortnite", correct: false }
        ]
    },
    {
        question: "Which company released the arcade game Pong?",
        answers: [
            { text: "Nintendo", correct: false },
            { text: "Sony", correct: false },
            { text: "Atari", correct: true },
            { text: "Microsoft", correct: false }
        ]
    },
    {
        question: "Space Invaders was one of the first games to:",
        answers: [
            { text: "have enemies", correct: false },
            { text: "take place in space", correct: false },
            { text: "save the player's high score", correct: true },
            { text: "use 3D graphics", correct: false }
        ]
    },
    {
        question: "Which of these is the best-selling NES game?",
        answers: [
            { text: "Super Mario Bros", correct: true },
            { text: "Super Mario Bros 3", correct: false },
            { text: "Tetris", correct: false },
            { text: "Donkey Kong", correct: false }
        ]
    },
    {
        question: "Which one of these popularized 3D graphics for fighting games?",
        answers: [
            { text: "Street Fighter", correct: false },
            { text: "Virtua Fighter", correct: true },
            { text: "Guilty Gear", correct: false },
            { text: "Tekken", correct: false }
        ]
    },
    {
        question: 'Which game has been termed "inarguably the most important" first-person shooter?',
        answers: [
            { text: "Call of Duty", correct: false },
            { text: "Quake", correct: false },
            { text: "Wolfenstein", correct: false },
            { text: "DOOM", correct: true }
        ]
    },
    {
        question: "Which company dominated the handheld market during the 2000s?",
        answers: [
            { text: "Nintendo", correct: true },
            { text: "PlayStation", correct: false },
            { text: "Xbox", correct: false },
            { text: "Atari", correct: false }
        ]
    },
    {
        question: "Which game takes place in Night City?",
        answers: [
            { text: "Grand Theft Auto V", correct: false },
            { text: "Cyberpunk 2077", correct: true },
            { text: "Red Dead Redemption 2", correct: false },
            { text: "Halo: Combat Evolved", correct: false }
        ]
    },
    {
        question: "Which game introduced Mario as a character?",
        answers: [
            { text: "Super Mario Bros", correct: false },
            { text: "Donkey Kong", correct: true },
            { text: "Sonic the Hedgehog", correct: false },
            { text: "Pong", correct: false }
        ]
    },
    {
        question: "Which game was bundled with the Wii in most regions?",
        answers: [
            { text: "Wii Sports", correct: true },
            { text: "Wii Fit", correct: false },
            { text: "Mario Kart Wii", correct: false },
            { text: "Super Mario Galaxy", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressElement = document.getElementById("quiz-progress");
const feedbackElement = document.getElementById("quiz-feedback");

// Stop here if the quiz elements are not on the current page.
if (questionElement && answerButtons && nextButton) {
    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;

    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        answered = false;
        nextButton.textContent = "Next";
        showQuestion();
    }

    function showQuestion() {
        resetState();

        const currentQuestion = questions[currentQuestionIndex];
        questionElement.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

        if (progressElement) {
            progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        }

        currentQuestion.answers.forEach((answer) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = answer.text;
            button.classList.add("appbtn");
            button.dataset.correct = String(answer.correct);
            button.addEventListener("click", selectAnswer);
            answerButtons.appendChild(button);
        });

        nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "See Result" : "Next";
    }

    function resetState() {
        nextButton.hidden = true;
        answered = false;
        answerButtons.replaceChildren();

        if (feedbackElement) feedbackElement.textContent = "";
    }

    function selectAnswer(event) {
        if (answered) return;
        answered = true;

        const selectedButton = event.currentTarget;
        const isCorrect = selectedButton.dataset.correct === "true";

        if (isCorrect) {
            score++;
            if (feedbackElement) feedbackElement.textContent = "Correct!";
        } else if (feedbackElement) {
            feedbackElement.textContent = "Not quite! The correct answer is highlighted.";
        }

        Array.from(answerButtons.children).forEach((button) => {
            if (button.dataset.correct === "true") {
                button.classList.add("correct");
            } else if (button === selectedButton) {
                button.classList.add("incorrect");
            }

            button.disabled = true;
            button.setAttribute("aria-disabled", "true");
        });

        nextButton.hidden = false;
        nextButton.focus();
    }

    function showScore() {
        resetState();
        questionElement.textContent = `You scored ${score} out of ${questions.length}!`;

        if (progressElement) {
            progressElement.textContent = "Quiz finished";
        }

        nextButton.textContent = "Play Again";
        nextButton.hidden = false;
    }

    nextButton.addEventListener("click", () => {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else if (currentQuestionIndex === questions.length - 1) {
            currentQuestionIndex++;
            showScore();
        } else {
            startQuiz();
        }
    });

    startQuiz();
}
