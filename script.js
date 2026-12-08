// Mobile navigation menu
const menuButton = document.getElementById("menu-button");
const navbar = document.getElementById("navbar");

if (menuButton && navbar) {
    menuButton.addEventListener("click", function() {
        navbar.classList.toggle("show-menu");
    });
}

// Product category filter
const filterButtons = document.querySelectorAll(".filter-button");
const productItems = document.querySelectorAll(".product-item");

for (const button of filterButtons) {
    button.addEventListener("click", function() {
        for (const otherButton of filterButtons) {
            otherButton.classList.remove("active");
        }
        button.classList.add("active");

        const selectedCategory = button.getAttribute("data-filter");

        for (const item of productItems) {
            if (selectedCategory === "all" || item.getAttribute("data-category") === selectedCategory) {
                item.classList.remove("hidden-product");
            } else {
                item.classList.add("hidden-product");
            }
        }
    });
}

// Basic enquiry form validation feedback
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function() {
        formMessage.textContent = "Your email application should open. The recipient address must be added by the bakery.";
    });
}