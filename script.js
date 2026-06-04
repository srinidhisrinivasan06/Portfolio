// Simple interactive feature: scroll to section smoothly
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const section = document.querySelector(this.getAttribute("href"));
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth" });
  });
});
