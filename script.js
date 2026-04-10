/**
 * SIGAA — IFC | Portal do Discente
 * Scripts de interação da interface
 */

"use strict";

/* --------------------------------------------------------------------------
   Seletores DOM (cached)
   -------------------------------------------------------------------------- */
const DOM = {
  userMenuBtn: () => document.getElementById("userMenuBtn"),
  userDropdown: () => document.getElementById("userDropdown"),
  userMenu: () => document.getElementById("userMenu"),
  mobileMenuBtn: () => document.getElementById("mobileMenuBtn"),
  mainNav: () => document.getElementById("mainNav"),
  navOverlay: () => document.getElementById("navOverlay"),
  progressFill: () => document.querySelector(".progress-ring__fill"),
  navLinks: () => document.querySelectorAll(".nav__link"),
};

/* --------------------------------------------------------------------------
   User Dropdown
   -------------------------------------------------------------------------- */
function toggleUserDropdown() {
  const dropdown = DOM.userDropdown();
  const trigger = DOM.userMenuBtn();
  if (!dropdown || !trigger) return;

  const isOpen = dropdown.classList.toggle("is-open");
  trigger.setAttribute("aria-expanded", String(isOpen));
}

function closeUserDropdown() {
  const dropdown = DOM.userDropdown();
  const trigger = DOM.userMenuBtn();
  if (!dropdown) return;

  dropdown.classList.remove("is-open");
  trigger?.setAttribute("aria-expanded", "false");
}

/* --------------------------------------------------------------------------
   Mobile Navigation
   -------------------------------------------------------------------------- */
function toggleMobileMenu() {
  const nav = DOM.mainNav();
  const overlay = DOM.navOverlay();
  const btn = DOM.mobileMenuBtn();
  if (!nav || !overlay || !btn) return;

  const isOpen = nav.classList.toggle("is-open");
  overlay.classList.toggle("is-active", isOpen);
  btn.setAttribute("aria-expanded", String(isOpen));
  overlay.setAttribute("aria-hidden", String(!isOpen));
}

function closeMobileMenu() {
  const nav = DOM.mainNav();
  const overlay = DOM.navOverlay();
  const btn = DOM.mobileMenuBtn();
  if (!nav) return;

  nav.classList.remove("is-open");
  overlay?.classList.remove("is-active");
  btn?.setAttribute("aria-expanded", "false");
  overlay?.setAttribute("aria-hidden", "true");
}

/* --------------------------------------------------------------------------
   Progress Ring Animation
   -------------------------------------------------------------------------- */
function animateProgressRing() {
  const fill = DOM.progressFill();
  if (!fill) return;

  const RADIUS = 52;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const PROGRESS = 47;
  const targetOffset = CIRCUMFERENCE - (PROGRESS / 100) * CIRCUMFERENCE;

  fill.style.strokeDasharray = String(CIRCUMFERENCE);
  fill.style.strokeDashoffset = String(CIRCUMFERENCE);

  requestAnimationFrame(() => {
    fill.style.transition = "stroke-dashoffset 1.5s ease-in-out";
    fill.style.strokeDashoffset = String(targetOffset);
  });
}

/* --------------------------------------------------------------------------
   Navigation — active state
   -------------------------------------------------------------------------- */
function setupNavigation() {
  DOM.navLinks().forEach((link) => {
    link.addEventListener("click", (event) => {
      DOM.navLinks().forEach((item) =>
        item.classList.remove("nav__link--active"),
      );
      event.currentTarget.classList.add("nav__link--active");
    });
  });
}

/* --------------------------------------------------------------------------
   Click Outside — fecha dropdowns
   -------------------------------------------------------------------------- */
function handleOutsideClick(event) {
  const userMenu = DOM.userMenu();
  if (userMenu && !userMenu.contains(event.target)) {
    closeUserDropdown();
  }
}

/* --------------------------------------------------------------------------
   Keyboard — acessibilidade
   -------------------------------------------------------------------------- */
function handleKeyDown(event) {
  if (event.key === "Escape") {
    closeUserDropdown();
    closeMobileMenu();
  }
}

/* --------------------------------------------------------------------------
   Event Binding
   -------------------------------------------------------------------------- */
function bindEvents() {
  DOM.userMenuBtn()?.addEventListener("click", toggleUserDropdown);
  DOM.mobileMenuBtn()?.addEventListener("click", toggleMobileMenu);
  DOM.navOverlay()?.addEventListener("click", closeMobileMenu);

  document.addEventListener("click", handleOutsideClick);
  document.addEventListener("keydown", handleKeyDown);
}

/* --------------------------------------------------------------------------
   Inicialização
   -------------------------------------------------------------------------- */
function init() {
  bindEvents();
  setupNavigation();

  // Anima o anel de progresso com delay para suavidade
  setTimeout(animateProgressRing, 400);
}

document.addEventListener("DOMContentLoaded", init);
