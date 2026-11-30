const questions = [
    {
        question: "Which of these was an early video game created in 1958?",
        answers: ["Tennis for Two", "Pong", "Super Mario Bros", "Fortnite"],
        correct: "Tennis for Two",
        explanation: "William Higinbotham created Tennis for Two in 1958 for an exhibition at Brookhaven National Laboratory.",
        category: "history", difficulty: "easy"
    },
    {
        question: "Which company released the arcade game Pong?",
        answers: ["Nintendo", "Sony", "Atari", "Microsoft"],
        correct: "Atari",
        explanation: "Atari manufactured Pong after Allan Alcorn created the prototype as a training exercise.",
        category: "history", difficulty: "easy"
    },
    {
        question: "Space Invaders helped popularize which feature?",
        answers: ["Saving the player's high score", "Online multiplayer", "Full 3D worlds", "Touch controls"],
        correct: "Saving the player's high score",
        explanation: "Space Invaders was one of the first games to save a player's score, encouraging people to return and beat it.",
        category: "history", difficulty: "medium"
    },
    {
        question: "Which game is the best-selling NES title?",
        answers: ["Super Mario Bros", "Super Mario Bros. 3", "Tetris", "Donkey Kong"],
        correct: "Super Mario Bros",
        explanation: "Super Mario Bros. became the best-selling NES game, with more than 40 million copies sold.",
        category: "consoles", difficulty: "easy"
    },
    {
        question: "Which game helped popularize 3D polygon graphics in fighting games?",
        answers: ["Street Fighter", "Virtua Fighter", "Guilty Gear", "Mortal Kombat"],
        correct: "Virtua Fighter",
        explanation: "Sega AM2's Virtua Fighter used fully 3D polygon graphics and became an important influence on 3D fighting games.",
        category: "graphics", difficulty: "medium"
    },
    {
        question: "Which game is a landmark early first-person shooter released in 1993?",
        answers: ["Call of Duty", "Quake", "Wolfenstein", "DOOM"],
        correct: "DOOM",
        explanation: "DOOM was released by id Software in 1993 and became one of the most influential early first-person shooters.",
        category: "games", difficulty: "easy"
    },
    {
        question: "Which company dominated the handheld market during much of the 2000s?",
        answers: ["Nintendo", "PlayStation", "Xbox", "Atari"],
        correct: "Nintendo",
        explanation: "Nintendo remained a major force in handheld gaming with systems such as the Game Boy Advance and Nintendo DS.",
        category: "consoles", difficulty: "medium"
    },
    {
        question: "Which game takes place in Night City?",
        answers: ["Grand Theft Auto V", "Cyberpunk 2077", "Red Dead Redemption 2", "Halo: Combat Evolved"],
        correct: "Cyberpunk 2077",
        explanation: "Cyberpunk 2077 is set in Night City, a fictional city in the Cyberpunk universe.",
        category: "games", difficulty: "easy"
    },
    {
        question: "Which game introduced Mario as a character?",
        answers: ["Super Mario Bros", "Donkey Kong", "Sonic the Hedgehog", "Pong"],
        correct: "Donkey Kong",
        explanation: "Mario first appeared in the 1981 arcade game Donkey Kong, where he was originally called Jumpman.",
        category: "games", difficulty: "easy"
    },
    {
        question: "Which game was included with the Wii in most regions?",
        answers: ["Wii Sports", "Wii Fit", "Mario Kart Wii", "Super Mario Galaxy"],
        correct: "Wii Sports",
        explanation: "Wii Sports was bundled with the Wii in most territories and demonstrated the console's motion controls.",
        category: "consoles", difficulty: "easy"
    },
    {
        question: "Chrono Trigger was originally released for which console?",
        answers: ["PlayStation", "Super Nintendo", "Nintendo 64", "Sega Saturn"],
        correct: "Super Nintendo",
        explanation: "Chrono Trigger first launched for the Super Nintendo Entertainment System in Japan in 1995.",
        category: "consoles", difficulty: "medium"
    },
    {
        question: "Final Fantasy VII was first released on which home console?",
        answers: ["Nintendo 64", "PlayStation", "Dreamcast", "PlayStation 2"],
        correct: "PlayStation",
        explanation: "Final Fantasy VII was developed for and first released on Sony's original PlayStation in 1997.",
        category: "consoles", difficulty: "easy"
    },
    {
        question: "Which Nintendo 64 game was the first Zelda title with 3D graphics?",
        answers: ["Majora's Mask", "A Link to the Past", "Ocarina of Time", "The Wind Waker"],
        correct: "Ocarina of Time",
        explanation: "The Legend of Zelda: Ocarina of Time brought the series into 3D on the Nintendo 64 in 1998.",
        category: "graphics", difficulty: "medium"
    },
    {
        question: "Halo: Combat Evolved was released as a launch game for which console?",
        answers: ["PlayStation 2", "Xbox", "GameCube", "Xbox 360"],
        correct: "Xbox",
        explanation: "Halo: Combat Evolved launched alongside Microsoft's original Xbox on November 15, 2001.",
        category: "consoles", difficulty: "medium"
    },
    {
        question: "What is the name of the fictional city in Grand Theft Auto IV?",
        answers: ["Los Santos", "Vice City", "Liberty City", "Night City"],
        correct: "Liberty City",
        explanation: "Grand Theft Auto IV takes place in Liberty City, a fictional city inspired by New York City.",
        category: "games", difficulty: "medium"
    },
    {
        question: "Which controller feature was central to the Nintendo Wii's design?",
        answers: ["Motion controls", "A touchscreen", "A trackball", "Virtual reality"],
        correct: "Motion controls",
        explanation: "The Wii Remote used motion detection and pointing controls as a central part of the console's gameplay approach.",
        category: "graphics", difficulty: "medium"
    },
    {
        question: "Virtua Racing was originally developed for which Sega arcade board?",
        answers: ["Model 1", "Model 2", "Naomi", "System 16"],
        correct: "Model 1",
        explanation: "Virtua Racing was a Sega AM2 title built for the Model 1 arcade system board.",
        category: "graphics", difficulty: "hard"
    },
    {
        question: "Which game introduced the Tactical Soul system?",
        answers: ["Castlevania: Aria of Sorrow", "Kingdom Hearts", "Chrono Trigger", "The World Ends with You"],
        correct: "Castlevania: Aria of Sorrow",
        explanation: "Aria of Sorrow introduced the Tactical Soul system, allowing Soma Cruz to absorb abilities from enemies.",
        category: "games", difficulty: "hard"
    },
    {
        question: "Which game was developed using CD Projekt Red's REDengine 4?",
        answers: ["Red Dead Redemption 2", "Cyberpunk 2077", "Grand Theft Auto V", "Halo: Combat Evolved"],
        correct: "Cyberpunk 2077",
        explanation: "Cyberpunk 2077 was developed using REDengine 4, a version of CD Projekt Red's in-house engine.",
        category: "graphics", difficulty: "hard"
    },
    {
        question: "Which company published Red Dead Redemption 2?",
        answers: ["Rockstar Games", "Nintendo", "Bungie", "Square Enix"],
        correct: "Rockstar Games",
        explanation: "Rockstar Games published Red Dead Redemption 2.",
        category: "games", difficulty: "medium"
    },
    {
        question: "What name is commonly used for 2D techniques that imitate 3D depth?",
        answers: ["2.5D graphics", "Ray tracing", "Voxel shading", "Motion capture"],
        correct: "2.5D graphics",
        explanation: "Parallax layers, sprite scaling and similar tricks can create the impression of depth on 2D hardware. These techniques are often called 2.5D graphics.",
        category: "graphics", difficulty: "easy"
    },
    {
        question: "Which generation of consoles is commonly called the 8-bit era?",
        answers: ["Third generation", "First generation", "Fifth generation", "Seventh generation"],
        correct: "Third generation",
        explanation: "The third generation is commonly referred to as the 8-bit era and includes the Famicom/NES generation.",
        category: "history", difficulty: "easy"
    },
    {
        question: "Which handheld introduced two screens, with the lower screen being touch-sensitive?",
        answers: ["Game Boy Advance", "Nintendo DS", "PlayStation Portable", "Game Gear"],
        correct: "Nintendo DS",
        explanation: "The Nintendo DS used two screens, with a touch-sensitive lower display as one of its defining features.",
        category: "consoles", difficulty: "medium"
    },
    {
        question: "Which system used specially formatted optical discs instead of standard DVDs?",
        answers: ["Nintendo GameCube", "PlayStation 2", "Xbox 360", "PlayStation 3"],
        correct: "Nintendo GameCube",
        explanation: "The GameCube used small, specially formatted optical discs rather than standard-size DVDs.",
        category: "consoles", difficulty: "hard"
    },
    {
        question: "Which game is associated with the PlayStation Portable and Square Enix?",
        answers: ["Kingdom Hearts Birth by Sleep", "Wii Sports", "Pong", "Virtua Racing"],
        correct: "Kingdom Hearts Birth by Sleep",
        explanation: "Kingdom Hearts Birth by Sleep was released for Sony's PlayStation Portable in 2010.",
        category: "games", difficulty: "hard"
    },
    {
        question: "Which game is a 2007 action role-playing game set in Shibuya?",
        answers: ["The World Ends with You", "Silent Hill", "DOOM", "Tekken 5"],
        correct: "The World Ends with You",
        explanation: "The World Ends with You is set in Tokyo's Shibuya district and was originally released for Nintendo DS.",
        category: "games", difficulty: "hard"
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressElement = document.getElementById("quiz-progress");
const feedbackElement = document.getElementById("quiz-feedback");
const difficultySelect = document.getElementById("quiz-difficulty");
const categorySelect = document.getElementById("quiz-category");
const timedCheckbox = document.getElementById("quiz-timed");
const startButton = document.getElementById("quiz-start-btn");
const timerElement = document.getElementById("quiz-timer");
const timerFill = document.getElementById("quiz-timer-fill");
const resultsElement = document.getElementById("quiz-results");
const bestScoreElement = document.getElementById("quiz-best-score");

if (questionElement && answerButtons && nextButton && startButton) {
    let activeQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;
    let secondsLeft = 20;
    let timerId = null;
    let timedMode = false;
    let quizFinished = false;
    let currentDifficulty = "all";
    let currentCategory = "all";
    let answerOrder = [];

    function shuffle(items) {
        const shuffled = items.slice();
        for (let index = shuffled.length - 1; index > 0; index--) {
            const other = Math.floor(Math.random() * (index + 1));
            [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
        }
        return shuffled;
    }

    function getBestScores() {
        try {
            return JSON.parse(localStorage.getItem("graphicsSiteQuizScores") || "{}") || {};
        } catch (error) {
            return {};
        }
    }

    function saveBestScore() {
        const scores = getBestScores();
        const key = `${currentDifficulty}:${currentCategory}:${timedMode ? "timed" : "normal"}`;
        const previous = Number(scores[key] || 0);
        if (score > previous) scores[key] = score;
        try {
            localStorage.setItem("graphicsSiteQuizScores", JSON.stringify(scores));
        } catch (error) {
        }
        updateBestScore();
        return score > previous;
    }

    function updateBestScore() {
        const scores = getBestScores();
        const key = `${difficultySelect.value}:${categorySelect.value}:${timedCheckbox.checked ? "timed" : "normal"}`;
        const best = scores[key];
        bestScoreElement.textContent = best === undefined ? "Best score: not set" : `Best score: ${best} correct`;
    }

    function clearTimer() {
        if (timerId !== null) window.clearInterval(timerId);
        timerId = null;
    }

    function setTimerVisual() {
        if (!timerElement || !timerFill) return;
        timerElement.textContent = `${secondsLeft}s`;
        timerFill.style.width = `${Math.max(0, (secondsLeft / 20) * 100)}%`;
        timerElement.classList.toggle("is-low", secondsLeft <= 5);
    }

    function startTimer() {
        clearTimer();
        const isTimed = timedMode;
        timerElement.hidden = !isTimed;
        document.querySelector(".quiz-timer-track").hidden = !isTimed;
        if (!isTimed) return;
        secondsLeft = 20;
        setTimerVisual();
        timerId = window.setInterval(() => {
            if (answered) return;
            secondsLeft--;
            setTimerVisual();
            if (secondsLeft <= 0) {
                clearTimer();
                selectAnswer(null, true);
            }
        }, 1000);
    }

    function getFilteredQuestions() {
        return questions.filter((question) => {
            const matchesDifficulty = currentDifficulty === "all" || question.difficulty === currentDifficulty;
            const matchesCategory = currentCategory === "all" || question.category === currentCategory;
            return matchesDifficulty && matchesCategory;
        });
    }

    function resetQuestionView() {
        clearTimer();
        answered = false;
        answerButtons.replaceChildren();
        feedbackElement.textContent = "";
        resultsElement.hidden = true;
        resultsElement.replaceChildren();
        nextButton.hidden = true;
    }

    function startQuiz() {
        currentDifficulty = difficultySelect.value;
        currentCategory = categorySelect.value;
        timedMode = timedCheckbox.checked;
        activeQuestions = shuffle(getFilteredQuestions());
        currentQuestionIndex = 0;
        score = 0;
        answered = false;
        quizFinished = false;
        startButton.textContent = "Restart Quiz";
        updateBestScore();

        if (!activeQuestions.length) {
            questionElement.textContent = "No questions are available for this combination yet.";
            progressElement.textContent = "Choose another difficulty or category.";
            answerButtons.replaceChildren();
            nextButton.hidden = true;
            timerElement.hidden = true;
            document.querySelector(".quiz-timer-track").hidden = true;
            return;
        }
        showQuestion();
    }

    function showQuestion() {
        resetQuestionView();
        const currentQuestion = activeQuestions[currentQuestionIndex];
        answerOrder = shuffle(currentQuestion.answers);
        questionElement.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;
        progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${activeQuestions.length} · ${currentQuestion.difficulty} · ${currentQuestion.category}`;

        answerOrder.forEach((answer, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "appbtn quiz-answer";
            button.textContent = `${index + 1}. ${answer}`;
            button.dataset.answer = answer;
            button.addEventListener("click", () => selectAnswer(answer, false, button));
            answerButtons.appendChild(button);
        });

        nextButton.textContent = currentQuestionIndex === activeQuestions.length - 1 ? "See Results" : "Next Question";
        startTimer();
    }

    function selectAnswer(selectedAnswer, timedOut = false, selectedButton = null) {
        if (answered || quizFinished) return;
        answered = true;
        clearTimer();

        const currentQuestion = activeQuestions[currentQuestionIndex];
        const isCorrect = selectedAnswer === currentQuestion.correct;
        if (isCorrect) score++;

        Array.from(answerButtons.children).forEach((button) => {
            if (button.dataset.answer === currentQuestion.correct) button.classList.add("correct");
            else if (button === selectedButton) button.classList.add("incorrect");
            button.disabled = true;
            button.setAttribute("aria-disabled", "true");
        });

        if (timedOut) {
            feedbackElement.textContent = `Time's up! The correct answer is ${currentQuestion.correct}. ${currentQuestion.explanation}`;
            window.playSound && window.playSound("wrong");
        } else if (isCorrect) {
            feedbackElement.textContent = `Correct! ${currentQuestion.explanation}`;
            window.playSound && window.playSound("correct");
        } else {
            feedbackElement.textContent = `Not quite. The correct answer is ${currentQuestion.correct}. ${currentQuestion.explanation}`;
            window.playSound && window.playSound("wrong");
        }

        nextButton.hidden = false;
        nextButton.focus();
    }

    function showResults() {
        clearTimer();
        quizFinished = true;
        resetQuestionView();
        quizFinished = true;
        const total = activeQuestions.length;
        const percentage = total ? Math.round((score / total) * 100) : 0;
        let grade = "Keep practising!";
        if (percentage >= 90) grade = "Excellent! You really know your video game history.";
        else if (percentage >= 75) grade = "Great job! You know a lot about gaming history.";
        else if (percentage >= 50) grade = "Not bad! A little more exploring and you'll get there.";

        const newRecord = saveBestScore();
        questionElement.textContent = "Quiz completed!";
        progressElement.textContent = `Final score: ${score} / ${total}`;
        resultsElement.hidden = false;
        resultsElement.append(
            makeResultStat(`${score}/${total}`, "Correct answers"),
            makeResultStat(`${percentage}%`, "Final score"),
            makeResultStat(newRecord ? "NEW BEST" : (getBestScores()[`${currentDifficulty}:${currentCategory}:${timedMode ? "timed" : "normal"}`] || score), "Best score")
        );
        resultsElement.appendChild(makeResultMessage(grade));
        if (newRecord) resultsElement.appendChild(makeResultMessage("You set a new high score for this quiz setup!"));
        nextButton.textContent = "Play Again";
        nextButton.hidden = false;
        window.playSound && window.playSound("success");
    }

    function makeResultStat(value, label) {
        const item = document.createElement("div");
        item.className = "quiz-result-stat";
        const strong = document.createElement("strong");
        strong.textContent = String(value);
        const span = document.createElement("span");
        span.textContent = label;
        item.append(strong, span);
        return item;
    }

    function makeResultMessage(text) {
        const paragraph = document.createElement("p");
        paragraph.className = "quiz-result-message";
        paragraph.textContent = text;
        return paragraph;
    }

    nextButton.addEventListener("click", () => {
        if (quizFinished) {
            startQuiz();
            return;
        }
        if (!answered) return;
        if (currentQuestionIndex < activeQuestions.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            showResults();
        }
    });

    [difficultySelect, categorySelect, timedCheckbox].forEach((control) => {
        control.addEventListener("change", updateBestScore);
    });
    startButton.addEventListener("click", startQuiz);

    document.addEventListener("keydown", (event) => {
        if (document.activeElement && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
        if (!answered && !quizFinished && /^[1-4]$/.test(event.key)) {
            const button = answerButtons.children[Number(event.key) - 1];
            if (button && !button.disabled) button.click();
        } else if (event.key === "Enter" && !nextButton.hidden && document.activeElement !== startButton) {
            nextButton.click();
        }
    });

    updateBestScore();
    questionElement.textContent = "Ready?";
    progressElement.textContent = "Choose your settings and press Start Quiz.";
}
