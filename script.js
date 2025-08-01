// ==============================================================================
// 50 MCQs Data - The full list of 50 questions.
// آپ کو یہ لسٹ اپنے Python کوڈ سے کاپی کرنی ہوگی۔
// ==============================================================================
const questions_data = [
    // Basic Concepts
    {"question": "Reactions that proceed in both directions are called:", "urdu_question": "وہ تعاملات جو دونوں سمتوں میں چلتے ہیں، کیا کہلاتے ہیں؟", "options": ["Irreversible reactions", "Reversible reactions", "Static reactions", "Nuclear reactions"], "answer": "Reversible reactions"},
    {"question": "Which symbol represents a reversible reaction?", "urdu_question": "کونسی علامت ریورسیبل تعامل کو ظاہر کرتی ہے؟", "options": ["→", "⇌", "↑", "↓"], "answer": "⇌"},
    // ... یہاں اپنے باقی تمام 48 سوالات پیسٹ کریں ...
    {"question": "A very large Kc value implies the mixture has almost all:", "urdu_question": "Kc کی بہت بڑی قیمت کا مطلب ہے کہ مکسچر میں تقریباً تمام ہیں:", "options": ["Reactants", "Products", "Intermediates", "Gases"], "answer": "Products"},
    {"question": "The 'active mass' concept is central to which law?", "urdu_question": "'ایکٹو ماس' کا تصور کس قانون کا مرکز ہے؟", "options": ["Conservation of Mass", "Constant Proportions", "Law of Mass Action", "Ideal Gas Law"], "answer": "Law of Mass Action"},
];

// --- DOM Elements ---
const loginScreen = document.getElementById('login-screen');
const quizScreen = document.getElementById('quiz-screen');
const recordModal = document.getElementById('record-modal');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const startQuizBtn = document.getElementById('start-quiz-btn');
const welcomeUser = document.getElementById('welcome-user');
const progressLabel = document.getElementById('progress-label');
const scoreLabel = document.getElementById('score-label');
const questionEng = document.getElementById('question-eng');
const questionUrdu = document.getElementById('question-urdu');
const optionsContainer = document.getElementById('options-container');
const feedbackLabel = document.getElementById('feedback-label');
const viewRecordBtn = document.getElementById('view-record-btn');
const closeModalBtn = document.querySelector('.close-btn');
const printRecordBtn = document.getElementById('print-record-btn');

// --- Global Variables ---
let currentQuestionIndex, score, correctAnswersCount, incorrectAnswersCount, quizQuestions, userName, phoneNumber, timerId;

// --- Full Screen Function ---
function goFullScreen() {
    const elem = document.documentElement; // The entire HTML document
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { /* Safari */
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { /* IE11 */
        elem.msRequestFullscreen();
    }
}

// --- Main Quiz Logic ---
function startQuiz() {
    userName = nameInput.value.trim();
    phoneNumber = phoneInput.value.trim();

    if (!userName || !phoneNumber) {
        alert("Please enter both your name and phone number.");
        return;
    }
    if (!/^\d+$/.test(phoneNumber)) {
        alert("Phone number must contain only digits (0-9).");
        return;
    }
    
    // **یہی وہ جگہ ہے جہاں فل اسکرین کا جادو ہوتا ہے**
    goFullScreen();

    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    correctAnswersCount = 0;
    incorrectAnswersCount = 0;
    quizQuestions = shuffleArray([...questions_data]);

    // Switch screens
    loginScreen.style.display = 'none';
    quizScreen.style.display = 'flex';
    
    welcomeUser.textContent = `Welcome, ${userName}!`;
    displayQuestion();
}

function displayQuestion() {
    feedbackLabel.textContent = '';
    optionsContainer.innerHTML = '';
    clearTimeout(timerId);

    if (currentQuestionIndex < quizQuestions.length) {
        const qData = quizQuestions[currentQuestionIndex];
        
        progressLabel.textContent = `Question: ${currentQuestionIndex + 1} / ${quizQuestions.length}`;
        scoreLabel.textContent = `Score: ${score}`;
        questionEng.textContent = qData.question;
        questionUrdu.textContent = qData.urdu_question;

        const shuffledOptions = shuffleArray([...qData.options]);
        shuffledOptions.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => checkAnswer(option, qData.answer, button));
            optionsContainer.appendChild(button);
        });
    } else {
        showFinalResults();
    }
}

function checkAnswer(selectedOption, correctAnswer, button) {
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correctAnswer) {
            btn.classList.add('correct');
        }
    });

    if (selectedOption === correctAnswer) {
        score += 5;
        correctAnswersCount++;
        feedbackLabel.textContent = "Correct!";
        feedbackLabel.className = 'feedback-label correct';
    } else {
        incorrectAnswersCount++;
        button.classList.add('wrong');
        feedbackLabel.textContent = `Wrong! The correct answer was: ${correctAnswer}`;
        feedbackLabel.className = 'feedback-label wrong';
    }
    scoreLabel.textContent = `Score: ${score}`;
    timerId = setTimeout(nextQuestion, 3000);
}

function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

function showFinalResults() {
    const totalPossibleScore = quizQuestions.length * 5;
    const message = `Quiz Complete, ${userName}!\n\nYour Final Score: ${score} / ${totalPossibleScore}\n\nکیا آپ مین مینو پر واپس جانا چاہتے ہیں؟`;
    
    // Exit full screen when quiz is over
    if (document.exitFullscreen) {
        document.exitFullscreen();
    }

    if (confirm(message)) {
        quizScreen.style.display = 'none';
        loginScreen.style.display = 'flex';
        nameInput.value = '';
        phoneInput.value = '';
    }
}

// --- Utility and Modal Functions ---
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showRecordModal() {
    const attempted = currentQuestionIndex;
    const percentage = attempted > 0 ? (correctAnswersCount / attempted) * 100 : 0;
    
    document.getElementById('record-name').textContent = userName;
    document.getElementById('record-phone').textContent = phoneNumber;
    document.getElementById('record-attempted').textContent = attempted;
    document.getElementById('record-correct').textContent = correctAnswersCount;
    document.getElementById('record-incorrect').textContent = incorrectAnswersCount;
    document.getElementById('record-score').textContent = score;
    document.getElementById('record-percentage').textContent = `${percentage.toFixed(2)}%`;

    recordModal.style.display = 'flex';
}

function hideRecordModal() {
    recordModal.style.display = 'none';
}

function printRecord() {
    window.print();
}

// --- Event Listeners ---
startQuizBtn.addEventListener('click', startQuiz);
viewRecordBtn.addEventListener('click', showRecordModal);
closeModalBtn.addEventListener('click', hideRecordModal);
printRecordBtn.addEventListener('click', printRecord);
window.addEventListener('click', (event) => {
    if (event.target == recordModal) hideRecordModal();
});