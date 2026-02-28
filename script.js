document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const icon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    }

    // --- Navbar Scroll Effect ---
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active Link Update
        updateActiveLink();
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    }

    // --- Contact Form ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            id: Date.now(),
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toLocaleString()
        };

        // Store in localStorage
        const responses = JSON.parse(localStorage.getItem('userResponses') || '[]');
        responses.push(formData);
        localStorage.setItem('userResponses', JSON.stringify(responses));

        // UI Feedback
        formStatus.innerHTML = '<p style="color: #10b981; margin-top: 1rem;">Message sent successfully!</p>';
        contactForm.reset();

        setTimeout(() => {
            formStatus.innerHTML = '';
        }, 3000);
    });

    // --- Admin Login & Dashboard ---
    const loginForm = document.getElementById('admin-login-form');
    const loginContainer = document.getElementById('admin-login-container');
    const adminDashboard = document.getElementById('admin-dashboard');
    const responsesList = document.getElementById('responses-list');
    const loginError = document.getElementById('login-error');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('admin-password');
    const logoutBtn = document.getElementById('logout-btn');

    // Password Toggle
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePasswordBtn.querySelector('i').classList.toggle('fa-eye');
        togglePasswordBtn.querySelector('i').classList.toggle('fa-eye-slash');
    });

    // Handle Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('admin-username').value;
        const password = passwordInput.value;

        if (username === 'admin' && password === 'admin123') {
            showDashboard();
        } else {
            loginError.textContent = 'Invalid credentials. Try admin / admin123';
        }
    });

    function showDashboard() {
        loginContainer.classList.add('hidden');
        adminDashboard.classList.remove('hidden');
        renderResponses();
    }

    function renderResponses() {
        const responses = JSON.parse(localStorage.getItem('userResponses') || '[]');
        
        if (responses.length === 0) {
            responsesList.innerHTML = '<p class="no-data">No responses yet.</p>';
            return;
        }

        responsesList.innerHTML = responses.map(res => `
            <div class="response-card">
                <div class="header">
                    <span class="name">${res.name}</span>
                    <span class="time">${res.timestamp}</span>
                </div>
                <div class="email">${res.email}</div>
                <div class="message">${res.message}</div>
            </div>
        `).reverse().join('');
    }

    // Logout
    logoutBtn.addEventListener('click', () => {
        adminDashboard.classList.add('hidden');
        loginContainer.classList.remove('hidden');
        loginForm.reset();
        loginError.textContent = '';
    });

    // --- Reveal Animations ---
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    // Also reveal sections on scroll
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });

    // Initial call for active link
    updateActiveLink();
});
