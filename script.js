const buttons = document.querySelectorAll(".more-btn");
const texts = document.querySelectorAll(".more-text");

buttons.forEach((btn, index) => {
  const text = texts[index];
  btn.addEventListener("click", () => {
    text.classList.toggle("hidden");
    btn.textContent = text.classList.contains("hidden") ? "More" : "Less";
  });
});
