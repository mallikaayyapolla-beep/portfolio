document.addEventListener("DOMContentLoaded", function () {
    console.log("Mallika Portfolio Loaded Successfully!");

    document.querySelectorAll('nav a').forEach(function(link) {
        link.addEventListener("click", function() {
            console.log("Navigating to " + link.textContent);
        });
    });
});