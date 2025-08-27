const toggleBtn = document.getElementById("toggleBtn");
const closeBtn = document.getElementById("closeBtn");
const sidebar = document.getElementById("sidebar");
const content = document.querySelector(".content");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.add("active");
  content.classList.add("shift");
});

closeBtn.addEventListener("click", () => {
  sidebar.classList.remove("active");
  content.classList.remove("shift");
});
