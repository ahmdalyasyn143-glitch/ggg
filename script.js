// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Simple form validation if needed (for future contact form)
function validateForm() {
    // Placeholder for form validation
    return true;
}

// WhatsApp link tracking
document.querySelectorAll('.whatsapp-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Could add analytics here
        console.log('WhatsApp link clicked');
    });
});