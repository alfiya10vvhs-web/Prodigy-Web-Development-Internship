// Simple scroll effect for navbar
window.addEventListener("scroll", () => {
    document.querySelector("header").style.boxShadow =
        window.scrollY > 50 ? "0 4px 10px rgba(0,0,0,0.4)" : "none";
});