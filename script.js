const menu = document.querySelector(".menu");
const toggle = document.querySelector(".toggle");
const particlesContainer = document.getElementById("floating-particles");

// Create floating particles
function createParticles() {
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div");
    particle.classList.add("floating-particle");

    const size = Math.random() * 15 + 5;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.animationDuration = `${Math.random() * 12 + 8}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;

    particlesContainer.appendChild(particle);
  }
}

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");

  // Add a subtle vibration effect to the toggle button
  toggle.style.animation = "vibrate 0.3s linear";
  setTimeout(() => {
    toggle.style.animation = "";
  }, 300);
});

// Add tooltip hover effect
const items = document.querySelectorAll(".menu li");
items.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    const tooltip = item.querySelector(".tooltip");
    const color = item.getAttribute("style").split("--clr:")[1].split(";")[0];
    tooltip.style.background = "rgba(255, 255, 255, 0.95)";
    tooltip.style.color = "#333";
    tooltip.style.boxShadow = `0 5px 15px ${color}80`;
  });
});

// Initialize particles
createParticles();

// Add CSS for vibration animation
const style = document.createElement("style");
style.textContent = `
      @keyframes vibrate {
        0% { transform: rotate(0deg); }
        25% { transform: rotate(3deg); }
        50% { transform: rotate(0deg); }
        75% { transform: rotate(-3deg); }
        100% { transform: rotate(0deg); }
      }
    `;
document.head.appendChild(style);
