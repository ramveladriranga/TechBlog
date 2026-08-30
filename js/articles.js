/* =========================================================
   TECHFORGE - ARTICLE JAVASCRIPT
   ========================================================= */


/* =========================================================
   INITIALIZE ARTICLE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeReadingProgress();

    initializeCodeCopy();

    initializeArticleLinkCopy();

    initializeTableOfContents();

    initializeSmoothScrolling();

});


/* =========================================================
   1. READING PROGRESS
========================================================= */

function initializeReadingProgress() {

    const progress =
        document.getElementById("articleProgress");


    const article =
        document.querySelector(".article-content");


    if (!progress || !article) {
        return;
    }


    function updateProgress() {

        const articleTop =
            article.offsetTop;


        const articleHeight =
            article.offsetHeight;


        const viewportHeight =
            window.innerHeight;


        const scrollPosition =
            window.scrollY;


        const totalScrollable =
            articleHeight - viewportHeight;


        if (totalScrollable <= 0) {

            progress.style.width = "0%";

            return;

        }


        const currentPosition =
            scrollPosition - articleTop;


        const percentage =
            (currentPosition / totalScrollable) * 100;


        const safePercentage =
            Math.min(
                100,
                Math.max(
                    0,
                    percentage
                )
            );


        progress.style.width =
            `${safePercentage}%`;

    }


    window.addEventListener(
        "scroll",
        updateProgress,
        { passive: true }
    );


    window.addEventListener(
        "resize",
        updateProgress
    );


    updateProgress();

}


/* =========================================================
   2. COPY CODE
========================================================= */

function initializeCodeCopy() {

    const buttons =
        document.querySelectorAll(
            ".copy-code"
        );


    if (!buttons.length) {
        return;
    }


    buttons.forEach(button => {

        button.addEventListener(
            "click",
            async () => {

                const codeBlock =
                    button.closest(
                        ".code-block"
                    );


                const code =
                    codeBlock?.querySelector(
                        "code"
                    );


                if (!code) {
                    return;
                }


                try {

                    await navigator.clipboard.writeText(
                        code.innerText
                    );


                    showCopySuccess(
                        button
                    );


                } catch (error) {

                    console.error(
                        "Failed to copy code:",
                        error
                    );


                    fallbackCopy(
                        code.innerText,
                        button
                    );

                }

            }
        );

    });

}


/* =========================================================
   COPY SUCCESS
========================================================= */

function showCopySuccess(button) {

    const originalContent =
        button.innerHTML;


    button.innerHTML =
        '<i class="bi bi-check2"></i> Copied';


    button.classList.add(
        "copy-success"
    );


    setTimeout(() => {

        button.innerHTML =
            originalContent;


        button.classList.remove(
            "copy-success"
        );

    }, 2000);

}


/* =========================================================
   FALLBACK COPY
========================================================= */

function fallbackCopy(
    text,
    button
) {

    const textarea =
        document.createElement(
            "textarea"
        );


    textarea.value = text;


    textarea.style.position =
        "fixed";


    textarea.style.opacity =
        "0";


    document.body.appendChild(
        textarea
    );


    textarea.select();


    try {

        document.execCommand(
            "copy"
        );


        showCopySuccess(
            button
        );

    } catch (error) {

        console.error(
            "Fallback copy failed:",
            error
        );

    }


    document.body.removeChild(
        textarea
    );

}


/* =========================================================
   3. COPY ARTICLE URL
========================================================= */

function initializeArticleLinkCopy() {

    const button =
        document.getElementById(
            "copyArticleLink"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        async () => {

            const url =
                window.location.href;


            try {

                await navigator.clipboard.writeText(
                    url
                );


                showLinkCopySuccess(
                    button
                );


            } catch (error) {

                console.error(
                    "Failed to copy article URL:",
                    error
                );


                fallbackCopy(
                    url,
                    button
                );

            }

        }
    );

}


/* =========================================================
   ARTICLE LINK COPY SUCCESS
========================================================= */

function showLinkCopySuccess(button) {

    const originalContent =
        button.innerHTML;


    button.innerHTML =
        '<i class="bi bi-check2"></i>';


    setTimeout(() => {

        button.innerHTML =
            originalContent;

    }, 2000);

}


/* =========================================================
   4. TABLE OF CONTENTS
========================================================= */

function initializeTableOfContents() {

    const sections =
        document.querySelectorAll(
            ".article-content h2[id]"
        );


    const links =
        document.querySelectorAll(
            ".article-toc a"
        );


    if (!sections.length || !links.length) {
        return;
    }


    const linkMap =
        new Map();


    links.forEach(link => {

        const target =
            link
                .getAttribute("href")
                ?.replace("#", "");


        if (target) {

            linkMap.set(
                target,
                link
            );

        }

    });


    function updateActiveSection() {

        let currentSection =
            sections[0]?.id || "";


        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top;


            if (sectionTop <= 160) {

                currentSection =
                    section.id;

            }

        });


        links.forEach(link => {

            link.classList.remove(
                "active"
            );

        });


        const activeLink =
            linkMap.get(
                currentSection
            );


        if (activeLink) {

            activeLink.classList.add(
                "active"
            );

        }

    }


    window.addEventListener(
        "scroll",
        updateActiveSection,
        { passive: true }
    );


    updateActiveSection();

}


/* =========================================================
   5. SMOOTH SCROLLING
========================================================= */

function initializeSmoothScrolling() {

    const tocLinks =
        document.querySelectorAll(
            ".article-toc a"
        );


    tocLinks.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !targetId ||
                    !targetId.startsWith("#")
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {
                    return;
                }


                event.preventDefault();


                const navbarHeight =
                    document.querySelector(
                        ".navbar"
                    )?.offsetHeight || 0;


                const position =
                    target.getBoundingClientRect().top
                    +
                    window.scrollY
                    -
                    navbarHeight
                    -
                    25;


                window.scrollTo({

                    top: position,

                    behavior: "smooth"

                });

            }
        );

    });

}