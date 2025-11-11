// Preloader Animation
window.addEventListener("load", () => {
  document.getElementById("preloader").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("preloader").style.display = "none";
  }, 450);
});

// Typing Text Animation
const roles = [
  "Developer", "Designer", "Entrepreneur", "Strategist", "Brand Expert", "Consultant"
];
let index = 0, char = 0, typing = true;
const typedElement = document.getElementById("typed");
function typingEffect() {
  if (typing) {
    if (char < roles[index].length) {
      typedElement.textContent += roles[index][char];
      char++;
      setTimeout(typingEffect, 95);
    } else {
      typing = false;
      setTimeout(removingEffect, 950);
    }
  }
}
function removingEffect() {
  if (char > 0) {
    typedElement.textContent = roles[index].slice(0, char - 1);
    char--;
    setTimeout(removingEffect, 40);
  } else {
    index = (index + 1) % roles.length;
    typing = true;
    setTimeout(typingEffect, 340);
  }
}
typingEffect();

// Smooth Scrolling for nav-links
document.querySelectorAll('.nav-link, .btn').forEach(link => {
  if (link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
    });
  }
});

// Sticky Navbar + Background change
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if(window.scrollY > 30) {
    navbar.style.background = "var(--secondary)";
    navbar.style.boxShadow = "0 5px 16px rgba(91,93,247,.16)";
  } else {
    navbar.style.background = "";
    navbar.style.boxShadow = "";
  }
});

// Reveal Animation on Scroll (Intersection Observer)
const reveals = document.querySelectorAll('.reveal');
const observer = new window.IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.13 });
reveals.forEach(rev => observer.observe(rev));

// Dark/Light Mode Toggle with localStorage
const body = document.body;
const themeBtn = document.getElementById("theme-toggle");
function setTheme(theme) {
  if(theme === "dark") {
    body.classList.add("dark");
    themeBtn.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark");
    themeBtn.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
}
themeBtn.addEventListener("click", () => {
  setTheme(body.classList.contains("dark") ? "light" : "dark");
});
window.addEventListener("DOMContentLoaded", () => {
  setTheme(localStorage.getItem("theme") || "light");
});

// Hamburger Responsive Navigation
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
  hamburger.classList.toggle("active");
});

// Scroll-to-Top Button
const scrollBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  if(window.scrollY > 380) {
    scrollBtn.classList.add("active");
  } else {
    scrollBtn.classList.remove("active");
  }
});
scrollBtn.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

// Active nav link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = "";
  sections.forEach(section => {
    if(window.scrollY >= section.offsetTop - 120) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href').slice(1) === current) link.classList.add('active');
  });
});

// Counter Animation
const counts = document.querySelectorAll('.count');
counts.forEach(count => {
  function updateCount() {
    const target = +count.getAttribute('data-target');
    const val = +count.textContent;
    const increment = Math.max(1, Math.floor(target / 45));
    if(val < target) {
      count.textContent = val + increment;
      setTimeout(updateCount, 40);
    } else {
      count.textContent = target;
    }
  }
  window.addEventListener('DOMContentLoaded', updateCount);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

/* Optionally: Handle contact form (demo) */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("Thanks for reaching out! For direct chat, use WhatsApp or email.");
  this.reset();
});