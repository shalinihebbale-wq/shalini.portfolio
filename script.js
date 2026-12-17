
console.log("Welcome to Shalini Hebbale's Portfolio!");

const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to " + this.textContent);
    });
});
