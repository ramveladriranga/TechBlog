/* =========================================================
   TECHFORGE - MAIN JAVASCRIPT
   ========================================================= */


/* =========================================================
   1. DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeNavbar();
    initializeNewsletter();
    initializeScrollEffects();
    initializeArticleLinks();

});


/* =========================================================
   2. NAVBAR
========================================================= */

function initializeNavbar() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) {
        return;
    }


    window.addEventListener("scroll", () => {

        if (window.scrollY > 30) {

            navbar.classList.add("navbar-scrolled");

        } else {

            navbar.classList.remove("navbar-scrolled");

        }

    });


    /*
     * Close mobile navigation after clicking
     * an internal navigation link.
     */

    const navigationLinks =
        document.querySelectorAll(
            ".navbar .nav-link"
        );


    const navigationMenu =
        document.querySelector(
            "#mainNavigation"
        );


    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {

            if (
                window.innerWidth < 992 &&
                navigationMenu.classList.contains("show")
            ) {

                const bootstrapCollapse =
                    bootstrap.Collapse.getInstance(
                        navigationMenu
                    );


                if (bootstrapCollapse) {

                    bootstrapCollapse.hide();

                }

            }

        });

    });

}


/* =========================================================
   3. NEWSLETTER
========================================================= */

function initializeNewsletter() {

    const newsletterForm =
        document.querySelector(
            ".newsletter-form"
        );


    if (!newsletterForm) {
        return;
    }


    newsletterForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const emailInput =
                newsletterForm.querySelector(
                    "input[type='email']"
                );


            if (!emailInput) {
                return;
            }


            const email =
                emailInput.value.trim();


            if (!isValidEmail(email)) {

                showNewsletterMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            /*
             * Backend will be connected later.
             * For now we simply show confirmation.
             */

            showNewsletterMessage(
                "Thanks for subscribing! We'll keep you updated.",
                "success"
            );


            emailInput.value = "";

        }
    );

}


/* =========================================================
   4. EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return emailPattern.test(email);

}


/* =========================================================
   5. NEWSLETTER MESSAGE
========================================================= */

function showNewsletterMessage(
    message,
    type
) {

    let messageElement =
        document.querySelector(
            ".newsletter-message"
        );


    /*
     * Create message element if it
     * doesn't already exist.
     */

    if (!messageElement) {

        messageElement =
            document.createElement("div");


        messageElement.className =
            "newsletter-message";


        const form =
            document.querySelector(
                ".newsletter-form"
            );


        form.parentNode.insertBefore(
            messageElement,
            form.nextSibling
        );

    }


    messageElement.textContent = message;


    messageElement.classList.remove(
        "newsletter-success",
        "newsletter-error"
    );


    if (type === "success") {

        messageElement.classList.add(
            "newsletter-success"
        );

    } else {

        messageElement.classList.add(
            "newsletter-error"
        );

    }


    /*
     * Remove the message automatically.
     */

    setTimeout(() => {

        messageElement.remove();

    }, 5000);

}


/* =========================================================
   6. SCROLL EFFECTS
========================================================= */

function initializeScrollEffects() {

    const cards =
        document.querySelectorAll(
            ".topic-card, .article-card, .project-card"
        );


    if (!cards.length) {
        return;
    }


    /*
     * Intersection Observer lets us
     * animate cards when they enter
     * the viewport.
     */

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "card-visible"
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.1
            }
        );


    cards.forEach(card => {

        card.classList.add(
            "card-hidden"
        );


        observer.observe(card);

    });

}


/* =========================================================
   7. ARTICLE LINKS
========================================================= */

function initializeArticleLinks() {

    /*
     * This will eventually be replaced by
     * our article data system.
     */

    const articleCards =
        document.querySelectorAll(
            ".article-card"
        );


    articleCards.forEach(card => {

        card.style.cursor = "pointer";


        card.addEventListener(
            "click",
            event => {

                /*
                 * Don't redirect when the user
                 * clicks an actual link inside
                 * the card.
                 */

                if (
                    event.target.closest("a")
                ) {

                    return;

                }


                const titleElement =
                    card.querySelector("h3");


                if (!titleElement) {
                    return;
                }


                const title =
                    titleElement.textContent
                        .trim();


                console.log(
                    `Article selected: ${title}`
                );

            }
        );

    });

}


/* =========================================================
   8. BACK TO TOP
========================================================= */

function createBackToTopButton() {

    const button =
        document.createElement("button");


    button.className =
        "back-to-top";


    button.innerHTML =
        '<i class="bi bi-arrow-up"></i>';


    button.setAttribute(
        "aria-label",
        "Back to top"
    );


    document.body.appendChild(button);


    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 500) {

                button.classList.add(
                    "show"
                );

            } else {

                button.classList.remove(
                    "show"
                );

            }

        }
    );


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/*
 * Enable Back To Top
 */

createBackToTopButton();