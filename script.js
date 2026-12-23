
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', function () {
    if (navMenu.classList.contains('active')) {
        navMenu.style.display = 'none';
        navMenu.classList.remove('active');
    } else {
        navMenu.style.display = 'flex';
        navMenu.classList.add('active');
    }
});

const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navMenu.classList.remove('active');
    });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) contactForm.addEventListener('submit', function (e) {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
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
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

const currentYear = new Date().getFullYear();
const copyrightElement = document.querySelector('.copyright p');

if (copyrightElement) {
    const currentText = copyrightElement.textContent;
    const updatedText = currentText.replace('2023', currentYear.toString());
    copyrightElement.innerHTML = updatedText;
}

// Hide navbar on scroll down, show on scroll up
const header = document.querySelector('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY <= 0) {
        header.classList.remove('header-hidden');
    } else if (currentScrollY > lastScrollY && currentScrollY > header.offsetHeight) {
        header.classList.add('header-hidden');
    } else if (currentScrollY < lastScrollY) {
        header.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
}, { passive: true });

// Blog listing and article views
const blogList = document.getElementById('blogList');
const blogPost = document.getElementById('blogPost');

function createElement(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
}

function postUrl(id) {
    return 'blog.html?id=' + encodeURIComponent(id);
}

function postImage(post) {
    const image = createElement('img');
    image.src = post.image;
    image.alt = post.imageAlt;
    return image;
}

function renderList(posts) {
    const cards = posts.map(post => {
        const card = createElement('article', null, 'blog-card');
        const cardLink = createElement('a', null, 'blog-card-link');
        cardLink.href = postUrl(post.id);

        const content = createElement('div', null, 'blog-card-content');
        const heading = createElement('h2', post.title);
        const description = createElement('p', post.introduction.trim().split(/\s+/).slice(0, 30).join(' ') + '…');
        const readMore = createElement('span', 'Read more', 'blog-read-more');
        content.append(heading, description, readMore);
        cardLink.append(postImage(post), content);
        card.append(cardLink);
        return card;
    });
    blogList.replaceChildren(...cards);
}

function renderPost(post) {
    document.title = post.title + ' | TechSolutions';
    const heading = createElement('h1', post.title);
    const metadata = createElement('p', null, 'blog-meta');
    const date = createElement('time', new Date(post.date + 'T00:00:00Z').toLocaleDateString('en', {
        year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
    }));
    date.dateTime = post.date;
    metadata.append(document.createTextNode('By ' + post.author + ' · '), date);
    const image = postImage(post);
    image.className = 'blog-hero-image';
    const intro = createElement('p', post.introduction, 'blog-intro');
    const sections = post.sections.map(section => {
        const block = createElement('section');
        block.append(createElement('h2', section.heading));
        section.paragraphs.forEach(paragraph => block.append(createElement('p', paragraph)));
        return block;
    });
    const summary = createElement('section');
    summary.append(createElement('h2', 'Summary'), createElement('p', post.summary));
    const conclusion = createElement('section');
    conclusion.append(createElement('h2', 'Conclusion'), createElement('p', post.conclusion));
    blogPost.replaceChildren(heading, metadata, image, intro, ...sections, summary, conclusion);
}

async function loadBlogs() {
    if (!blogList || !blogPost) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const listing = document.getElementById('blogListing');
    const detail = document.getElementById('blogDetail');
    listing.hidden = id !== null;
    detail.hidden = id === null;
    const target = id === null ? blogList : blogPost;
    try {
        const response = await fetch('blogs.json');
        if (!response.ok) throw new Error('Unable to load blogs');
        const posts = await response.json();
        if (id === null) {
            renderList(posts);
        } else {
            const post = posts.find(item => item.id === id);
            if (post) {
                renderPost(post);
            } else {
                blogPost.append(createElement('h1', 'Blog post not found'),
                    createElement('p', 'Choose a post from the list of all blogs.'));
            }
        }
    } catch (error) {
        target.replaceChildren(createElement('p', 'Blog posts could not be loaded. Please refresh or open the site using a local web server.'));
    }
}

loadBlogs();
