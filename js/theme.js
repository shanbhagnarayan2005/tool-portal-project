// Light/dark theme toggle, shared by every page.
// The theme is stored as a "data-theme" attribute on <html>, and the choice is
// remembered in the browser's localStorage (a small per-browser store).
// Light is the default if nothing is saved or storage is blocked.

(function () {
  var root = document.documentElement;

  function readSaved() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function save(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      // Storage blocked: the theme still works, it just is not remembered.
    }
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
    }
  }

  // Apply the saved theme right away (this script loads in <head>) to avoid a flash.
  apply(readSaved() === "dark" ? "dark" : "light");

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    apply(root.getAttribute("data-theme"));
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      save(next);
    });
  });
})();
