"use strict";

/* The phone menu. Wider screens show the links and hide the button. */
const menuButton = document.querySelector(".menu");
const setMenu = (open) => menuButton.setAttribute("aria-expanded", open);
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
  setMenu(false);
  menuButton.focus();
});
