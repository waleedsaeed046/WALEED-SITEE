// ===== UTILITIES =====
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

// ===== MOBILE NAV =====
const navToggle = $('.nav__toggle');
const navMenu   = $('#nav-menu');

function closeMenu(){
  navMenu.classList.remove('show');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
}
function openMenu(){
  navMenu.classList.add('show');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close menu');
}

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  expanded ? closeMenu() : openMenu();
});
$$('.nav__menu a').forEach(a => a.addEventListener('click', closeMenu));

// ===== THEME TOGGLE (light/dark with localStorage) =====
const themeBtn = $('#theme-toggle');
const root = document.documentElement;
const STORAGE_KEY = 'preferred-theme';

function applyTheme(mode){
  if(mode === 'light'){ root.classList.add('light'); }
  else{ root.classList.remove('light'); }
  themeBtn?.setAttribute('aria-pressed', mode === 'light' ? 'true' : 'false');
  $('#sr-live').textContent = `Theme set to ${mode}`;
}

const savedTheme = localStorage.getItem(STORAGE_KEY);
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
applyTheme(savedTheme ?? (prefersLight ? 'light' : 'dark'));

themeBtn?.addEventListener('click', () => {
  const isLight = root.classList.contains('light');
  const next = isLight ? 'dark' : 'light';
  localStorage.setItem(STORAGE_KEY, next);
  applyTheme(next);
});

// ===== REVEAL-ON-SCROLL =====
const revealEls = $$('.reveal');
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    }
  });
}, { root: null, threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// ===== BACK TO TOP BUTTON =====
const backToTop = $('#back-to-top');
function toggleBackToTop(){
  if(window.scrollY > 600){ backToTop.classList.add('show'); }
  else{ backToTop.classList.remove('show'); }
}
window.addEventListener('scroll', toggleBackToTop);
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== CONTACT FORM VALIDATION (client-side only) =====
const form = $('#contact-form');
const statusEl = $('#form-status');

function showError(input, message){
  const errorEl = $(`#${input.id}-error`);
  if(errorEl){ errorEl.textContent = message || ''; }
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validate(){
  let ok = true;
  const name = $('#name');
  const email = $('#email');
  const message = $('#message');

  if(!name.value.trim()){ showError(name, 'Please enter your name'); ok = false; }
  else{ showError(name, ''); }

  if(!email.value.trim()){
    showError(email, 'Please enter your email');
    ok = false;
  }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
    showError(email, 'Enter a valid email');
    ok = false;
  }else{ showError(email, ''); }

  if(!message.value.trim()){ showError(message, 'Please write a message'); ok = false; }
  else{ showError(message, ''); }

  return ok;
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  statusEl.textContent = '';
  if(!validate()) return;

  // Simulate a successful submit (no backend wired here)
  form.reset();
  statusEl.textContent = 'Thanks! Your message was prepared locally (no data sent).';
});

// ===== YEAR IN FOOTER =====
$('#year').textContent = new Date().getFullYear();
