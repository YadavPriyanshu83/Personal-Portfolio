document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // NAVBAR & MOBILE MENU
    // ========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.getElementById('navbar');
    
    // Mobile menu toggle
    menuToggle?.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
        } else {
            navLinks.style.display = 'none';
        }
    });

    // Close mobile menu when link clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            navLinks.style.display = 'none';
        });
    });

    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = window.scrollY;
    });

    // ========================================
    // SMOOTH SCROLLING
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // TYPING ANIMATION
    // ========================================
    const typingElement = document.querySelector('.typing');
    if (typingElement) {
        const text = typingElement.textContent;
        typingElement.textContent = '';
        let charIndex = 0;

        function typeCharacter() {
            if (charIndex < text.length) {
                typingElement.textContent += text.charAt(charIndex);
                charIndex++;
                setTimeout(typeCharacter, 100);
            }
        }

        typeCharacter();
    }

    // ========================================
    // COUNTER ANIMATION
    // ========================================
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    function updateCount() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 50);
            } else {
                counter.innerText = target;
            }
        });
    }

    // Start counter when stats section is visible
    let counterStarted = false;
    window.addEventListener('scroll', function() {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection && !counterStarted) {
            const sectionTop = statsSection.getBoundingClientRect().top;
            if (sectionTop < window.innerHeight * 0.75) {
                updateCount();
                counterStarted = true;
            }
        }
    });

    // ========================================
    // SKILL BAR ANIMATION
    // ========================================
    const skillBars = document.querySelectorAll('.progress-bar');
    let skillsAnimated = false;

    window.addEventListener('scroll', function() {
        if (!skillsAnimated) {
            const skillsSection = document.querySelector('.skills-container');
            if (skillsSection) {
                const sectionTop = skillsSection.getBoundingClientRect().top;
                if (sectionTop < window.innerHeight * 0.75) {
                    skillBars.forEach(bar => {
                        const width = bar.getAttribute('data-width');
                        bar.style.width = width;
                    });
                    skillsAnimated = true;
                }
            }
        }
    });

    // ========================================
    // FORM SUBMISSION
    // ========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1]?.value || '';
            const message = this.querySelector('textarea').value;
            
            // Basic validation
            if (!name || !email || !message) {
                alert('Please fill in all required fields');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Show success message
            alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon!`);
            
            // Reset form
            this.reset();
        });
    }

    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('.section, .skill-card, .project-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });

    // ========================================
    // HIDE/SHOW NAVBAR ON SCROLL
    // ========================================
    let scrollDirection = 'down';
    let previousScrollY = 0;

    window.addEventListener('scroll', function() {
        if (window.scrollY > previousScrollY) {
            scrollDirection = 'down';
        } else {
            scrollDirection = 'up';
        }
        previousScrollY = window.scrollY;
    });

    console.log('✨ Portfolio loaded with enhanced animations and features!');
});