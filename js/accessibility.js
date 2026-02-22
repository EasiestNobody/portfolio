document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal, .chatbot-panel")
      .forEach(el => el.hidden = true);
  }
});
