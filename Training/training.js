const words = [
    {
        word: "винегрет",
        display: "в_негрет",
        missing: "и",
        association: "Вино не греть"
    },
    {
        word: "эстакада",
        display: "_стакада",
        missing: "э",
        association: "Это для ста кадров"
    },
    {
        word: "пессимист",
        display: "песс_мист",
        missing: "и",
        association: "Пёс по кличке Сим"
    },
    {
        word: "колоссальный",
        display: "кол_ссальный",
        missing: "о",
        association: "Колос сала"
    },
    {
        word: "корифей",
        display: "кор_фей",
        missing: "и",
        association: "Кора и феи"
    },
    {
        word: "эксперимент",
        display: "эксп_римент",
        missing: "е",
        association: "Эксперт и мент вместе проводят эксперимент"
    },
    {
        word: "диспетчер",
        display: "дисп_тчер",
        missing: "е",
        association: "Диск петь вечером не должен"
    },
    {
        word: "антресоли",
        display: "антрес_ли",
        missing: "о",
        association: "Треть соли"
    },
    {
        word: "абитуриент",
        display: "аб_туриент",
        missing: "и",
        association: "А бита — у Риты!"
    }
];

const wordDisplay = document.getElementById("wordDisplay");
const answerInput = document.getElementById("answerInput");
const checkButton = document.getElementById("checkButton");
const nextButton = document.getElementById("nextButton");

const resultBox = document.getElementById("resultBox");
const resultMessage = document.getElementById("resultMessage");
const correctWord = document.getElementById("correctWord");
const association = document.getElementById("association");

let currentWord = null;
let wordOrder = [];
let currentIndex = 0;
let isChecked = false;

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function prepareWords() {
    wordOrder = shuffleArray(words);
    currentIndex = 0;
}

function showWord() {
    if (currentIndex >= wordOrder.length) {
        prepareWords();
    }

    currentWord = wordOrder[currentIndex];

    wordDisplay.textContent = currentWord.display;

    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.focus();

    resultBox.classList.remove("visible");

    resultMessage.textContent = "";
    correctWord.textContent = "";
    association.textContent = "";

    checkButton.disabled = false;
    nextButton.disabled = true;

    isChecked = false;
}

function checkAnswer() {
    if (isChecked) return;

    const userAnswer = answerInput.value.trim().toLowerCase();

    if (userAnswer.length !== 1) {
        resultMessage.textContent = "Введи одну букву.";
        resultMessage.className = "result-message error";
        resultBox.classList.add("visible");
        return;
    }

    isChecked = true;

    if (userAnswer === currentWord.missing) {
        resultMessage.textContent = "Верно! Отличная работа.";
        resultMessage.className = "result-message success";
    } else {
        resultMessage.textContent = "Не совсем правильно. Запомни верное написание.";
        resultMessage.className = "result-message error";
    }

    correctWord.textContent = currentWord.word;
    association.textContent = "Ассоциация: " + currentWord.association;

    resultBox.classList.add("visible");

    answerInput.disabled = true;
    checkButton.disabled = true;
    nextButton.disabled = false;
}

function nextWord() {
    if (!isChecked) return;

    currentIndex++;
    showWord();
}

checkButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", nextWord);

answerInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkAnswer();
    }
});

prepareWords();
showWord();