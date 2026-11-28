(() => {
    'use strict';

    // Bootstrap form validation
    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add('was-validated');
        });
    });


    // Compact navbar on scroll

const header = document.querySelector(".site-header");
const navbar = document.querySelector(".main-navbar");
const categories = document.querySelector(".nav-categories");
const searchContainer = document.querySelector(".search-container");
const searchBar = document.querySelector(".search-bar");
const logo = document.querySelector(".nav-logo");
const navRight = document.querySelector(".nav-right");

function handleScroll() {

    if (!header) return;

    if (window.scrollY > 100) {

        // Compact header
        header.style.height = "85px";
        header.style.position = "sticky";
        header.style.top = "0";
        header.style.zIndex = "1050";

        navbar.style.height = "85px";

        // Hide categories
        categories.style.display = "none";

        // Move search into navbar
        searchContainer.style.position = "absolute";
        searchContainer.style.top = "0";
        searchContainer.style.left = "50%";
        searchContainer.style.transform = "translateX(-50%)";
        searchContainer.style.width = "48%";
        searchContainer.style.height = "85px";
        searchContainer.style.padding = "0";
        searchContainer.style.margin = "0";
        searchContainer.style.display = "flex";
        searchContainer.style.alignItems = "center";
        searchContainer.style.justifyContent = "center";
        searchContainer.style.zIndex = "3";

        searchBar.style.width = "100%";
        searchBar.style.height = "58px";
        searchBar.style.margin = "0";

        logo.style.position = "relative";
        logo.style.zIndex = "4";

        navRight.style.position = "relative";
        navRight.style.zIndex = "4";

    } else {

        // Restore normal header
        header.style.height = "";
        header.style.position = "";
        header.style.top = "";
        header.style.zIndex = "";

        navbar.style.height = "";

        categories.style.display = "";

        searchContainer.style.position = "";
        searchContainer.style.top = "";
        searchContainer.style.left = "";
        searchContainer.style.transform = "";
        searchContainer.style.width = "";
        searchContainer.style.height = "";
        searchContainer.style.padding = "";
        searchContainer.style.margin = "";
        searchContainer.style.display = "";
        searchContainer.style.alignItems = "";
        searchContainer.style.justifyContent = "";
        searchContainer.style.zIndex = "";

        searchBar.style.width = "";
        searchBar.style.height = "";
        searchBar.style.margin = "";

        logo.style.position = "";
        logo.style.zIndex = "";

        navRight.style.position = "";
        navRight.style.zIndex = "";
    }
}

window.addEventListener("scroll", handleScroll);

handleScroll();