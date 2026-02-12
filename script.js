
window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");
    navbar.style.background = window.scrollY > 50 ? "rgba(0,0,0,0.9)" : "rgba(0,0,0,0.7)";
});
