const toggleBtn = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const mainContent = document.getElementById("main-content");

let isOpen = false;

toggleBtn.addEventListener("click", () => {
  isOpen = !isOpen;
  sidebar.classList.toggle("active", isOpen);

  if (window.innerWidth <= 768) {
    overlay.classList.toggle("active", isOpen);
    mainContent.style.marginLeft = "0";
  } else {
    mainContent.style.marginLeft = isOpen ? "260px" : "0";
  }
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
  mainContent.style.marginLeft = "0";
  isOpen = false;
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    mainContent.style.marginLeft = sidebar.classList.contains("active") ? "260px" : "0";
    overlay.classList.remove("active");
  } else {
    mainContent.style.marginLeft = "0";
  }
});