function checkColor() {
  let input = document.getElementById("colorInput").value.toLowerCase();

  let red = document.getElementById("red");
  let yellow = document.getElementById("yellow");
  let green = document.getElementById("green");

  red.classList.remove("active");
  yellow.classList.remove("active");
  green.classList.remove("active");

  if (input === "red") {
    red.classList.add("active");
    document.getElementById("status").innerText = "STOP 🔴";
  } 
  else if (input === "yellow") {
    yellow.classList.add("active");
    document.getElementById("status").innerText = "READY 🟡";
  } 
  else if (input === "green") {
    green.classList.add("active");
    document.getElementById("status").innerText = "GO 🟢";
  } 
  else {
    document.getElementById("status").innerText = "Invalid color!";
  }
}