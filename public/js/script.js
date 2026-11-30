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

    function handleScroll() {
        if (!header) return;

        if (window.scrollY > 100) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }
    }

    window.addEventListener("scroll", handleScroll);

    // Check initial scroll position
    handleScroll();

})();