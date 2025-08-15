let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const laps = document.getElementById("laps");
const startPauseBtn = document.getElementById("startPauseBtn");
const themeToggle = document.getElementById("themeToggle");

startPauseBtn.addEventListener("click", toggleStartPause);
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("lapBtn").addEventListener("click", lap);
themeToggle.addEventListener("click", toggleTheme);

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let ms = Math.floor((diffInSec - ss) * 1000);

    let formattedHH = hh.toString().padStart(2, "0");
    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(3, "0");

    return `${formattedHH}:${formattedMM}:${formattedSS}.${formattedMS}`;
}

function toggleStartPause() {
    if (!running) {
        start();
        startPauseBtn.textContent = "Pause";
        startPauseBtn.classList.remove("start");
        startPauseBtn.classList.add("pause");
    } else {
        pause();
        startPauseBtn.textContent = "Start";
        startPauseBtn.classList.remove("pause");
        startPauseBtn.classList.add("start");
    }
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        display.innerHTML = timeToString(elapsedTime);
    }, 10);
    running = true;
}

function pause() {
    clearInterval(timerInterval);
    running = false;
}

function reset() {
    clearInterval(timerInterval);
    display.innerHTML = "00:00:00.000";
    elapsedTime = 0;
    running = false;
    laps.innerHTML = "";
    startPauseBtn.textContent = "Start";
    startPauseBtn.classList.remove("pause");
    startPauseBtn.classList.add("start");
}

function lap() {
    if (running) {
        let li = document.createElement("li");
        li.textContent = `Lap ${laps.children.length + 1}: ${timeToString(elapsedTime)}`;
        laps.appendChild(li);
    }
}

function toggleTheme() {
    document.body.classList.toggle("light-mode");
    themeToggle.textContent = document.body.classList.contains("light-mode") ? "🌙" : "☀️";
}
