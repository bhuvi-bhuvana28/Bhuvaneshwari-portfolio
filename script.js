
/* Mobile Navigation */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isExpanded = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isExpanded);

});


/* Close Mobile Menu After Clicking a Navigation Link */
navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* Resume Viewer */
const viewResumeBtn = document.getElementById("viewResumeBtn");
const resumeViewer = document.getElementById("resumeViewer");

viewResumeBtn.addEventListener("click", function () {

    resumeViewer.hidden = false;

    viewResumeBtn.hidden = true;

    resumeViewer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


/* Active Navigation Link on Scroll */
const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 130;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();
