// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing animation
const typedRole = document.getElementById("typed-role");
const roles = [
  "building useful technology.",
  "learning web development.",
  "exploring computer vision.",
  "solving problems with code."
];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeText() {
  const current = roles[roleIndex];
  typedRole.textContent = current.substring(0, letterIndex);

  if (!deleting && letterIndex < current.length) {
    letterIndex++;
    setTimeout(typeText, 75);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeText, 1250);
  } else if (letterIndex > 0) {
    letterIndex--;
    setTimeout(typeText, 35);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeText, 300);
  }
}
typeText();

// Reveal sections as they enter the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Contact form: opens the visitor's email app with a pre-filled message.
// For server-side form delivery, connect a form service later.
document.getElementById("contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:basa.nielmathewolivera@filamer.edu.ph?subject=${subject}&body=${body}`;
});

document.getElementById("year").textContent = new Date().getFullYear();
