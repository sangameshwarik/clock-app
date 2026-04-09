const clock = document.getElementById("clock");
const alarmInput = document.getElementById("alarm");
const mainBox = document.querySelector(".main");
const alarmMsg = document.createElement("p");
alarmMsg.style.textAlign = "center";
alarmMsg.style.marginTop = "5px";
alarmMsg.style.fontWeight = "bold";
alarmMsg.style.display = "none";
const setAlarmBtn = document.querySelector(".green");
setAlarmBtn.insertAdjacentElement("afterend", alarmMsg);
let alarmTime = "";
let alarmTriggered = false;
let darkMode = false;
const alarmSound = new Audio(
  "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
);
function updateTime() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  clock.textContent = `${hours}:${minutes}:${seconds}`;
  if (`${hours}:${minutes}` === alarmTime && !alarmTriggered) {
    alarmSound.play();
    alarmMsg.textContent = "Alarm Ringing!!";
    alarmMsg.style.color = "red";
    alarmTriggered = true;
  }
}
setInterval(updateTime, 1000);
updateTime();
function setalarm() {
  if (alarmInput.value === "") {
    alert("Please select alarm time");
    return;
  }
  alarmTime = alarmInput.value;
  alarmTriggered = false;
  alarmMsg.textContent = `Alarm set for ${alarmTime}`;
  alarmMsg.style.color = "black";
  alarmMsg.style.display = "block";
}
function toggle() {
  darkMode = !darkMode;

  if (darkMode) {
    document.body.style.background = "#121212";
    mainBox.style.background = "#2c2c2c";
    clock.style.color = "white";
    alarmMsg.style.color = "white";
  } else {
    document.body.style.background = "white";
    mainBox.style.background = "lightgray";
    clock.style.color = "black";
    alarmMsg.style.color = "black";
  }
}

