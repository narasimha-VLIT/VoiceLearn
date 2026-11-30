const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelector(".theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Dark mode on" : "Light mode on");
});

document.querySelectorAll(".welcome-action, .gold-button").forEach((button) => {
  button.addEventListener("click", () => showToast("Voice question mode is ready"));
});

document.querySelector(".text-button").addEventListener("click", () => {
  showToast("Opening your learning progress");
});

document.querySelector(".quiz-button").addEventListener("click", () => {
  showToast("Starting your 3-minute quiz");
});

document.querySelector(".avatar").addEventListener("click", () => {
  showToast("Profile menu");
});
