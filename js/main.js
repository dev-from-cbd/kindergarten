document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Simple mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navUl = document.querySelector('nav ul');
    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', () => {
            const isVisible = navUl.style.display === 'flex';
            navUl.style.display = isVisible ? 'none' : 'flex';
            
            if (!isVisible) {
                // Apply mobile menu styles
                navUl.style.position = 'absolute';
                navUl.style.top = '100%';
                navUl.style.left = '0';
                navUl.style.width = '100%';
                navUl.style.backgroundColor = 'white';
                navUl.style.flexDirection = 'column';
                navUl.style.padding = '20px';
                navUl.style.boxShadow = '0 10px 10px rgba(0,0,0,0.1)';
                
                const items = navUl.querySelectorAll('li');
                items.forEach(item => {
                    item.style.margin = '10px 0';
                });
            }
        });
    }

    // Hero section button smooth scroll
    const heroBtn = document.querySelector('.hero .btn-secondary');
    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});
