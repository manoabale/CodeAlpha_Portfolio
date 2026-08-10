// Highlight active nav link
const navLinks = document.querySelectorAll("nav a");
window.addEventListener("scroll", () => {
  let fromTop = window.scrollY + 100;
  navLinks.forEach(link => {
    let section = document.querySelector(link.hash);
    if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      link.style.color = "#00ff88";
    } else {
      link.style.color = "#eee";
    }
  });
});

// Smooth scroll
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.hash).scrollIntoView({ behavior: "smooth" });
  });
});

// Contact form simulation
function sendMessage() {
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  if (name && message) {
    alert(`Thanks ${name}, your message has been received:\n"${message}"`);
  } else {
    alert("Please fill in all fields before sending.");
  }
}

// Fade-in animation
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const position = section.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      section.classList.add("fade-in");
    }
  });
});
