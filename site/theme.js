// Applies the theme chosen with the header toggle before the page paints,
// so a light-theme visitor never sees a dark flash. Without a choice the
// page follows the system (prefers-color-scheme). The toggle is in script.js
(function () {
  try {
    const theme = localStorage.getItem('lilka-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch (e) {
    // Storage blocked: follow the system
  }
})();
