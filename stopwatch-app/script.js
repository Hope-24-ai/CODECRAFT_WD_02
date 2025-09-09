let startTime = 0;
let updatedTime = 0;
let difference = 0;
let tInterval;
let running = false;
let lapCounter = 0;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

function formatTime(ms) {
  let totalSeconds = Math.floor(ms / 1000);
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;
  let centiseconds = Math.floor((ms % 1000) / 10);

  return (
    (minutes < 10 ? "0" : "") + minutes + ":" +
    (seconds < 10 ? "0" : "") + seconds + "." +
    (centiseconds < 10 ? "0" : "") + centiseconds
  );
}

function updateTime() {
  updatedTime = Date.now() - startTime + difference;
  display.textContent = formatTime(updatedTime);
}

startPauseBtn.addEventListener("click", () => {
  if (!running) {
    startTime = Date.now();
    tInterval = setInterval(updateTime, 10);
    running = true;
    startPauseBtn.textContent = "Pause";
    startPauseBtn.classList.remove("bg-[#1A4D2B]", "text-[#38e07b]");
    startPauseBtn.classList.add("bg-[#4d1a1a]", "text-red-400");
  } else {
    clearInterval(tInterval);
    difference = updatedTime;
    running = false;
    startPauseBtn.textContent = "Resume";
    startPauseBtn.classList.remove("bg-[#4d1a1a]", "text-red-400");
    startPauseBtn.classList.add("bg-[#1A4D2B]", "text-[#38e07b]");
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(tInterval);
  startTime = 0;
  updatedTime = 0;
  difference = 0;
  running = false;
  lapCounter = 0;
  display.textContent = "00:00.00";
  startPauseBtn.textContent = "Start";
  laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
  if (running) {
    lapCounter++;
    let lapDiv = document.createElement("div");
    lapDiv.className = "flex items-center justify-between py-2 border-t border-[#29382f]";
    lapDiv.innerHTML = `
      <span class="text-sm font-medium text-white">Lap ${lapCounter}</span>
      <span class="text-white text-sm font-medium" style='font-family: "Spline Sans Mono", monospace;'>${formatTime(updatedTime)}</span>
    `;
    laps.prepend(lapDiv);
  }
});
