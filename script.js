let display = document.getElementById("display");
let themeToggle = document.getElementById("theme-toggle");
let isDark = false;

function appendValue(val) {
  display.value += val;
  display.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }],
    { duration: 150 }
  );
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  try {
    display.value = eval(display.value);
    display.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.1)" }, { transform: "scale(1)" }],
      { duration: 200 }
    );
  } catch {
    display.value = "Error";
  }
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  isDark = !isDark;
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});
