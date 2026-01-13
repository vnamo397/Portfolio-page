// Custom Cursor
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.clientX - 10) + 'px';
    cursor.style.top = (e.clientY - 10) + 'px';
});

// Typing Animation
const typedText = document.getElementById('typed-text');
const words = ['Professional Photographer', 'Visual Storyteller', 'Creative Artist'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typedText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeWriter, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeWriter, 500);
    } else {
        setTimeout(typeWriter, isDeleting ? 100 : 200);
    }
}

typeWriter();

// Scroll Animations
const sections = document.querySelectorAll('section');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// Fade up animation for elements
const fadeUpElements = document.querySelectorAll('.fade-up');

const fadeUpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

fadeUpElements.forEach(element => {
    fadeUpObserver.observe(element);
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Progress Bar Animation
const progressBars = document.querySelectorAll('.progress');

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target;
            const width = progress.style.width;
            progress.style.width = '0';
            setTimeout(() => {
                progress.style.width = width;
            }, 500);
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

// Header Background on Scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('nav ul li a');
    const logo = document.querySelector('.logo');
    const homeSection = document.getElementById('home');
    const aboutSection = document.getElementById('about');
    
    const homeRect = homeSection.getBoundingClientRect();
    const aboutRect = aboutSection.getBoundingClientRect();
    
    // If home section is in view (top of home is above top of viewport and bottom is below)
    if (homeRect.top <= 0 && homeRect.bottom > 0) {
        header.style.background = '#f5f5dc';
        navLinks.forEach(link => link.style.color = '#333');
        logo.style.color = '#333';
    } 
    // If about section is in view
    else if (aboutRect.top <= 0 && aboutRect.bottom > 0) {
        header.style.background = 'rgb(23, 22, 22)';
        navLinks.forEach(link => link.style.color = 'white');
        logo.style.color = 'white';
    } 
    // Default for other sections
    else {
        header.style.background = 'rgb(23, 22, 22)';
        navLinks.forEach(link => link.style.color = 'white');
        logo.style.color = 'white';
    }
});