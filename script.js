
/* ==============================
   Navbar Scroll Hide / Show
============================== */

const mainHeader = document.getElementById('mainHeader');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

let lastScrollPosition = window.scrollY;
let scrollTicking = false;

const scrollThreshold = 8;
const topThreshold = 10;

function updateNavbar() {

    const currentScrollPosition = window.scrollY;
    const scrollDifference = currentScrollPosition - lastScrollPosition;

    // Always show navbar at the top of the page
    if (currentScrollPosition <= topThreshold) {

        mainHeader.classList.remove('header-hidden');
        mainHeader.classList.add('header-visible');

    } else if (Math.abs(scrollDifference) >= scrollThreshold) {

        // Scroll DOWN: Show navbar
        if (scrollDifference > 0) {

            mainHeader.classList.remove('header-hidden');
            mainHeader.classList.add('header-visible');

        }

        // Scroll UP: Hide navbar
        else {

            mainHeader.classList.remove('header-visible');
            mainHeader.classList.add('header-hidden');

            // Close mobile menu when navbar hides
            navMenu.classList.remove('active');

            menuToggle.setAttribute('aria-expanded', 'false');
        }
    }

    lastScrollPosition = currentScrollPosition;
    scrollTicking = false;
}

window.addEventListener('scroll', function () {

    if (!scrollTicking) {

        window.requestAnimationFrame(updateNavbar);

        scrollTicking = true;
    }

}, { passive: true });


/* ==============================
   Mobile Navigation Toggle
============================== */

menuToggle.addEventListener('click', function () {

    const isActive = navMenu.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', String(isActive));

    // Ensure navbar is visible when opening menu
    mainHeader.classList.remove('header-hidden');
    mainHeader.classList.add('header-visible');

});


/* ==============================
   Navigation Link Handling
============================== */

const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {

    link.addEventListener('click', function () {

        navMenu.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');

        mainHeader.classList.remove('header-hidden');
        mainHeader.classList.add('header-visible');

    });

});


/* ==============================
   Contact Form
============================== */

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {

    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {

        alert('Please fill in all fields.');

        return;
    }

    alert('Thank you for your message! We will get back to you soon.');

    contactForm.reset();

});


/* ==============================
   Dark Mode Toggle
============================== */

const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function () {

    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {

        themeToggle.textContent = 'Light Mode';

    } else {

        themeToggle.textContent = 'Dark Mode';

    }

});


/* ==============================
   Smooth Scrolling
============================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        const targetId = this.getAttribute('href');

        if (!targetId || targetId === '#') {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            e.preventDefault();

            // Make navbar visible before navigation
            mainHeader.classList.remove('header-hidden');
            mainHeader.classList.add('header-visible');

            const headerHeight = mainHeader.offsetHeight;

            const targetPosition =
                targetElement.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({

                top: targetPosition,

                behavior: 'smooth'

            });

        }

    });

});


/* ==============================
   Dynamic Copyright Year
============================== */

const currentYear = new Date().getFullYear();

const copyrightElement = document.querySelector('.copyright p');

if (copyrightElement) {

    const currentText = copyrightElement.textContent;

    copyrightElement.textContent =
        currentText.replace('2023', currentYear.toString());

}
