// ===== Theme Toggle =====
(function() {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');

  // Load saved theme, default to light
  const saved = localStorage.getItem('theme') || 'light';
  root.setAttribute('data-theme', saved);

  // Click to toggle
  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // Keyboard accessibility
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle.click();
    }
  });
})();
