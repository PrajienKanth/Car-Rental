
/* DRIVE WAVE - CAR RENTAL WEBSITE */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION MENU
    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");

    function toggleMenu() {
        if (!menuIcon || !navbar) return;

        const isOpen = navbar.classList.toggle("active");

        menuIcon.classList.toggle("bx-menu", !isOpen);
        menuIcon.classList.toggle("bx-x", isOpen);
        menuIcon.setAttribute("aria-expanded", String(isOpen));
        menuIcon.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

    if (menuIcon && navbar) {
        menuIcon.addEventListener("click", toggleMenu);

        menuIcon.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleMenu();
            }
        });

        // Close menu after clicking a navigation link.
        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuIcon.classList.remove("bx-x");
                menuIcon.classList.add("bx-menu");
                menuIcon.setAttribute("aria-expanded", "false");
                menuIcon.setAttribute("aria-label", "Open navigation menu");
            });
        });

        // Close menu when clicking outside the header.
        document.addEventListener("click", function (event) {
            if (
                navbar.classList.contains("active") &&
                !event.target.closest("header")
            ) {
                navbar.classList.remove("active");
                menuIcon.classList.remove("bx-x");
                menuIcon.classList.add("bx-menu");
                menuIcon.setAttribute("aria-expanded", "false");
                menuIcon.setAttribute("aria-label", "Open navigation menu");
            }
        });

        // Close menu with the Escape key.
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                navbar.classList.remove("active");
                menuIcon.classList.remove("bx-x");
                menuIcon.classList.add("bx-menu");
                menuIcon.setAttribute("aria-expanded", "false");
                menuIcon.setAttribute("aria-label", "Open navigation menu");
            }
        });
    }


    // 2. BOOKING DATE VALIDATION
    const pickupDate = document.getElementById("pickup-date");
    const returnDate = document.getElementById("return-date");

    // Format a date as YYYY-MM-DD using local time.
    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    if (pickupDate && returnDate) {
        const today = formatDate(new Date());

        // Prevent past pickup dates.
        pickupDate.min = today;

        // Prevent past return dates.
        returnDate.min = today;

        function updateReturnDate() {
            returnDate.min = pickupDate.value || today;

            // Clear an invalid return date.
            if (
                pickupDate.value &&
                returnDate.value &&
                returnDate.value < pickupDate.value
            ) {
                returnDate.value = "";
            }
        }

        pickupDate.addEventListener("change", updateReturnDate);

        returnDate.addEventListener("change", function () {
            if (
                pickupDate.value &&
                returnDate.value &&
                returnDate.value < pickupDate.value
            ) {
                alert("Return date cannot be before the pickup date.");
                returnDate.value = "";
            }
        });
    }


    // 3. BOOKING FORM
    const bookingForm = document.querySelector(".form-container form");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            const locationInput = document.getElementById("location");

            if (locationInput && !locationInput.value.trim()) {
                event.preventDefault();
                alert("Please enter your pickup location.");
                locationInput.focus();
                return;
            }

            if (
                pickupDate &&
                returnDate &&
                pickupDate.value &&
                returnDate.value &&
                returnDate.value < pickupDate.value
            ) {
                event.preventDefault();
                alert("Please select a valid return date.");
                returnDate.focus();
                return;
            }

        });
    }


    // 4. NEWSLETTER FORM
    const newsletterForm = document.querySelector(".newsletter form");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const emailInput = document.getElementById("newsletter-email");

            if (!emailInput) return;

            const email = emailInput.value.trim();

            if (!email || !emailInput.checkValidity()) {
                emailInput.reportValidity();
                return;
            }

            alert(
                "Thank you for your interest in Drive Wave! " +
                "Newsletter subscriptions are not yet connected."
            );

            newsletterForm.reset();
        });
    }


    // 5. CLOSE MOBILE MENU ON RESIZE
    window.addEventListener("resize", function () {
        if (
            window.innerWidth > 850 &&
            navbar &&
            menuIcon
        ) {
            navbar.classList.remove("active");
            menuIcon.classList.remove("bx-x");
            menuIcon.classList.add("bx-menu");
            menuIcon.setAttribute("aria-expanded", "false");
            menuIcon.setAttribute("aria-label", "Open navigation menu");
        }
    });


    // 6. CURRENT YEAR IN FOOTER
    const copyrightText = document.querySelector(".copyright p");

    if (copyrightText) {
        copyrightText.innerHTML =
            "&copy; " +
            new Date().getFullYear() +
            " Drive Wave. All rights reserved.";
    }

});