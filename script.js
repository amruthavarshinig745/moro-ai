// Mobile menu toggle
function toggleMenu() {
  const nav = document.getElementById("navMenu");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;

    if (window.innerWidth <= 768) {
      document.getElementById("navMenu").style.display = "none";
    }

    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Accordion interaction
document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;

    document.querySelectorAll(".accordion-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

// AOS
AOS.init({
  duration: 900,
  once: false,
  easing: "ease-out-cubic",
  mirror: true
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

