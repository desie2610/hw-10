let count = 0;

const intervalId = setInterval(() => {
    count++;
    document.getElementById("task1").innerHTML += `Повідомлення ${count}<br>`;

    if (count === 5) {
        clearInterval(intervalId);
    }
}, 1000);


let pos = 0;
const box = document.getElementById("box");

const move = setInterval(() => {
    pos += 2;
    box.style.left = pos + "px";

    if (pos > 300) clearInterval(move);
}, 50);


let score = 0;
let time = 10;

const gameBox = document.getElementById("gameBox");
const scoreDisplay = document.getElementById("score");
const gameStatus = document.getElementById("gameStatus");

gameBox.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    gameBox.style.left = (Math.random() * 300) + "px";
    gameBox.style.top = (Math.random() * 300) + "px";
});

const gameTimer = setInterval(() => {
    time--;
    gameStatus.textContent = "Залишилось: " + time + " сек.";

    if (time <= 0) {
        clearInterval(gameTimer);
        gameStatus.textContent = "Гру завершено!";
        gameBox.style.pointerEvents = "none";
    }
}, 1000);

document.getElementById("startTimer").addEventListener("click", () => {
    const sec = Number(document.getElementById("seconds").value);
    const message = document.getElementById("message");

    if (sec <= 0) {
        message.textContent = "Введіть число більше 0";
        return;
    }

    message.textContent = `Очікуємо ${sec} секунд...`;

    setTimeout(() => {
        message.textContent = `Час вийшов! Пройшло ${sec} секунд.`;
    }, sec * 1000);
});