// Toggle menu (mobile only)
function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// Smooth scroll (DO NOT hide menu on desktop)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    // Close menu ONLY on mobile
    if (window.innerWidth <= 768) {
      document.getElementById("navMenu").style.display = "none";
    }

    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Scroll animations
AOS.init({
  duration: 900,
  once: true,
  easing: 'ease-out-cubic'
});

// Particle background
particlesJS("particles-js", {
  particles: {
    number: { value: 70 },
    color: { value: "#00c2ff" },
    size: { value: 2 },
    opacity: { value: 0.35 },
    move: { speed: 1.2 }
  }
});
