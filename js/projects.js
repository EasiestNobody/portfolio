document.querySelectorAll(".project-list li").forEach(item => {
  item.addEventListener("click", () => item.classList.toggle("active"));
});
