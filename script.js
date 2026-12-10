
// =================================
// 1. THEME SWITCHER
// =================================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    // Update button text based on the selected theme
    if (document.body.classList.contains("light-theme")) {
        themeButton.textContent = "Dark Theme";
    } else {
        themeButton.textContent = "Light Theme";
    }

});


// =================================
// 2. MOBILE NAVIGATION MENU
// =================================

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.textContent = isOpen ? "✕" : "☰";

});


// =================================
// 3. CLOSE MENU AFTER CLICKING LINK
// =================================

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});
