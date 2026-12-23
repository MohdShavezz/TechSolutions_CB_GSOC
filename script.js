
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('mainHeader');

// Mobile menu toggle
menuToggle.addEventListener('click', function () {
    navMenu.classList.toggle('active');
});

// Close mobile menu after clicking a navigation link
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navMenu.classList.remove('active');
    });
});

// Navbar hide/show on scroll
let lastScrollY = window.scrollY;
let ticking = false;

const scrollThreshold = 10;
const topOffset = 10;

function updateNavbar() {
    const currentScrollY = window.scrollY;
    const scrollDifference = currentScrollY - lastScrollY;

    // Always show navbar at the top
    if (currentScrollY <= topOffset) {
        header.classList.remove('navbar-hidden');
        header.classList.add('navbar-visible');
    }

    // Ignore very small scroll movements
    else if (Math.abs(scrollDifference) >= scrollThreshold) {

        // Scrolling down: show navbar
        if (scrollDifference > 0) {
            header.classList.remove('navbar-hidden');
            header.classList.add('navbar-visible');
        }

        // Scrolling up: hide navbar
        else {
            header.classList.remove('navbar-visible');
            header.classList.add('navbar-hidden');
        }
    }

    lastScrollY = currentScrollY;
    ticking = false;
}

window.addEventListener('scroll', function () {
    if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
    }
}, { passive: true });

// Contact form
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (!name.trim() || !email.trim() || !message.trim()) {
        alert('Please fill in all fields.');
        return;
    }

    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Dark mode toggle
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = 'Light Mode';
    } else {
        themeToggle.textContent = 'Dark Mode';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            e.preventDefault();

            // Show navbar when navigating to a section
            header.classList.remove('navbar-hidden');
            header.classList.add('navbar-visible');

            window.scrollTo({
                top: targetElement.offsetTop - header.offsetHeight,
                behavior: 'smooth'
            });
        }
    });
});

// Update copyright year
const currentYear = new Date().getFullYear();
const copyrightElement = document.querySelector('.copyright p');

if (copyrightElement) {
    copyrightElement.textContent =
        copyrightElement.textContent.replace('2023', currentYear);
}
