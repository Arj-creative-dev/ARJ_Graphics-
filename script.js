// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.2 });

reveals.forEach(el => observer.observe(el));


// SMOOTH SCROLL WHEN ARROW CLICKED
document.getElementById("scrollArrow").addEventListener("click", () => {
  document.querySelector(".services").scrollIntoView({
    behavior: "smooth"
  });
});