// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const body = document.body;
    
    if (mobileBtn) {
        mobileBtn.addEventListener('click', function() {
            body.classList.toggle('mobile-nav-active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            body.classList.remove('mobile-nav-active');
        });
    });
    
    // FAQ Accordion (for FAQ page)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        }
    });
    
    // Follow button functionality (for premium cards)
    const followBtns = document.querySelectorAll('.follow-btn');
    followBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('✨ Connected! You\'ll receive updates from this creator.');
            this.textContent = 'Connected ✓';
            this.style.opacity = '0.7';
            this.disabled = true;
        });
    });
    
    // Video card click simulation
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3')?.innerText || 'Video';
            alert(`🎬 Playing: "${title}"\n\nIn the full version, you would watch this TikTok/YouTube video and engage with the creator.`);
        });
    });
    
    // Form submission prevention (demo)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for reaching out! Our team will get back to you within 24 hours.');
            this.reset();
        });
    });
});