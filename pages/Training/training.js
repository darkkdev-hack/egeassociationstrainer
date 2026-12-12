const words = [
    {
        word: "винегрет",
        display: "вин_грет",
        missing: "е",
        association: "Вино не греть"
    },
    {
        word: "эстакада",
        display: "эст_када",
        missing: "а",
        association: "Это для ста кадров"
    },
    {
        word: "пессимист",
        display: "п_ссимист",
        missing: "е",
        association: "Пёс по кличке Сим"
    },
    {
        word: "колоссальный",
        display: "к_лоссальный",
        missing: "о",
        association: "Колют осы сало"
    },
    {
        word: "корифей",
        display: "к_рифей",
        missing: "о",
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
        display: "д_спетчер",
        missing: "и",
        association: "Диск петь вечером не должен"
    },
    {
        word: "антресоли",
        display: "антр_соли",
        missing: "е",
        association: "Треть соли"
    },
    {
        word: "абитуриент",
        display: "аб_туриент",
        missing: "и",
        association: "А бита — у Риты!"
    },
    {
        word: "прецедент",
        display: "пр_цедент",
        missing: "е",
        association: "В пресном цехе случился прецедент"
    },
    {
        word: "палисадник",
        display: "п_лисадник",
        missing: "а",
        association: "Палка и сад = палисадник"
    },
    {
        word: "наваждение",
        display: "нав_ждение",
        missing: "а",
        association: "На важный день я оставил наваждение"
    },
    {
        word: "компетентный",
        display: "комп_тентный",
        missing: "е",
        association: "Команда петь некомпетентна"
    },
    {
        word: "привилегия",
        display: "прив_легия",
        missing: "и",
        association: "При вилках только те, у кого есть привилегии"
    },
    {
        word: "сувенир",
        display: "сув_нир",
        missing: "е",
        association: "Суду Веня подарил сувенир"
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
let correctAnswers = 0;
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
    correctAnswers++;
    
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

function finishTraining() {
    wordDisplay.textContent = "Тренировка завершена!";
    document.querySelector(".word-hint").style.display = "none";

    answerInput.style.display = "none";
    document.querySelector(".answer-section label").style.display = "none";
    checkButton.style.display = "none";
    nextButton.style.display = "none";

    document.querySelector('label[for="answerInput"]').style.display = "";

    const total = wordOrder.length;
    const percentage = Math.round((correctAnswers / total) * 100);

    resultBox.classList.add("visible");

    resultMessage.textContent = "Все слова пройдены!";
    
    resultMessage.className = "result-message success";

    correctWord.textContent = `Результат: ${correctAnswers} из ${total} верно (${percentage}%)`;
    association.textContent = "";

    const restartButton = document.createElement("button");

    restartButton.textContent = "Пройти заново";
    restartButton.className = "button button-primary restart-button";

    restartButton.addEventListener("click", function() {
        restartButton.remove();

        answerInput.style.display = "";
        document.querySelector(".answer-section label").style.display = "";
        document.querySelector(".word-hint").style.display = "";
        document.querySelector('label[for="answerInput"]').style.display = "";
        checkButton.style.display = "";
        nextButton.style.display = "";

        correctAnswers = 0;
        prepareWords();
        showWord();
    });

    resultBox.appendChild(restartButton);
}

function nextWord() {
    if (!isChecked) return;

    currentIndex++;

    if (currentIndex >= wordOrder.length) {
        finishTraining();
    } else {
        showWord();
    }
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