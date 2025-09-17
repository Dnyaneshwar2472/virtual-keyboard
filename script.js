
const body = document.body;
let str = "";

body.addEventListener("keydown", function (event) {
  console.log(event.key);
  const audio = document.getElementById("myAudio");
  audio.currentTime = 0;
  audio.play();
  const a = document.getElementById(event.key);
  a.style.backgroundColor = "white";
  a.style.color = "black";

  if (event.key == "Backspace") {
    str = str.slice(0, -1);
    document.getElementById("text-field").innerText = str;
    document.getElementById("text").innerText = "";
  } else if (
    event.key == "CapsLock" ||
    event.key == "Enter" ||
    event.key == "Shift" ||
    event.key == "Control" ||
    event.key == "Meta" ||
    event.key == "Alt" ||
    event.key == "ArrowLeft" ||
    event.key == "ArrowRight" ||
    event.key == "AltGraph" ||
    event.key == "Tab"
  ) {
    document.getElementById("text-field").innerText = str;
  } else {
    str += event.key;
    document.getElementById("text-field").innerText = str;
    document.getElementById("text").innerText = event.key;
  }
});

body.addEventListener("keyup", function (event) {
  const a = document.getElementById(event.key);
  a.style.backgroundColor = "#3e5760";
  a.style.color = "white";
});
