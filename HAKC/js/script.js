// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
if (hamburger) {
    hamburger.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.toggle('active');
        }
    });
}

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Set active nav link
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

setActiveNav();

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;
        
        // Create email body
        const mailtoLink = `mailto:info@hakc.church?subject=Contact: ${subject}&body=Name: ${name}%0DEmail: ${email}%0D%0DMessage:%0D${message}`;
        
        console.log('Contact Form Submitted:', {
            name,
            email,
            subject,
            message
        });
        
        // Reset form
        contactForm.reset();
        
        // Show success message
        showAlert('Thank you! Your message has been submitted. We will get back to you soon.', 'success');
    });
}

// Prayer Form Handler
const prayerForm = document.getElementById('prayerForm');
if (prayerForm) {
    prayerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('prayerName').value;
        const email = document.getElementById('prayerEmail').value;
        const category = document.getElementById('prayerCategory').value;
        const request = document.getElementById('prayerRequest').value;
        const isPrivate = document.getElementById('prayerPrivacy').checked;
        
        console.log('Prayer Request Submitted:', {
            name,
            email,
            category,
            request,
            isPrivate
        });
        
        // Reset form
        prayerForm.reset();
        
        // Show success message
        showAlert('Your prayer request has been submitted. Thank you for trusting us with your prayers.', 'success');
    });
}

// Donation Form Handlers
function showDonationForm() {
    const form = document.getElementById('donationForm');
    if (form) {
        form.classList.remove('hidden');
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function hideDonationForm() {
    const form = document.getElementById('donationForm');
    if (form) {
        form.classList.add('hidden');
    }
}

function showBankInfo() {
    showAlert('Bank Transfer Information:\n\nBank Name: [Your Bank]\nAccount Name: HAKC\nAccount Number: XXXX-XXXX-XXXX\nRouting Number: XXXXXX\n\nPlease contact our office for more details.', 'info');
}

const donationForm = document.getElementById('donationForm');
if (donationForm) {
    const form = donationForm.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('donorName').value;
            const email = document.getElementById('donorEmail').value;
            const amount = document.getElementById('amount').value;
            const fund = document.getElementById('fund').value;
            const recurring = document.getElementById('recurring').checked;
            const anonymous = document.getElementById('anonymous').checked;
            
            console.log('Donation Submitted:', {
                name,
                email,
                amount,
                fund,
                recurring,
                anonymous
            });
            
            // In a real application, this would process payment through Stripe, PayPal, etc.
            showAlert(`Thank you for your generous donation of $${amount} to the ${fund} fund! God bless you.`, 'success');
            
            // Reset form
            form.reset();
            hideDonationForm();
        });
    }
}

// Toggle FAQ Items
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    
    // Close other open FAQs
    const allFAQs = document.querySelectorAll('.faq-item');
    allFAQs.forEach(item => {
        if (item !== faqItem && item.classList.contains('active')) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    faqItem.classList.toggle('active');
}

// Add Prayer Support
function addPrayerSupport(button) {
    const currentCount = parseInt(button.textContent.match(/\d+/)[0]);
    const newCount = currentCount + 1;
    button.textContent = `❤️ Pray (${newCount})`;
    button.style.backgroundColor = '#fee2e2';
    
    setTimeout(() => {
        button.style.backgroundColor = '';
        showAlert('Thank you for your prayer support!', 'info');
    }, 500);
}

// Handle Prayer Submission
function handlePrayerSubmission(e) {
    if (e) {
        e.preventDefault();
    }
    
    const name = document.getElementById('prayerName').value;
    const email = document.getElementById('prayerEmail').value;
    const category = document.getElementById('prayerCategory').value;
    const request = document.getElementById('prayerRequest').value;
    
    if (name && email && category && request) {
        console.log('Prayer submitted:', { name, email, category, request });
        document.getElementById('prayerForm').reset();
        showAlert('Thank you! Your prayer request has been submitted and will be lifted up by our prayer team.', 'success');
    }
}

// Handle Contact Form Submission
function handleContactForm(e) {
    if (e) {
        e.preventDefault();
    }
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    if (name && email && subject && message) {
        console.log('Contact submitted:', { name, email, subject, message });
        document.getElementById('contactForm').reset();
        showAlert('Thank you for contacting us! We will respond to your message soon.', 'success');
    }
}

// Handle Donation Form
function handleDonation(e) {
    if (e) {
        e.preventDefault();
    }
    
    const name = document.getElementById('donorName').value;
    const email = document.getElementById('donorEmail').value;
    const amount = document.getElementById('amount').value;
    const fund = document.getElementById('fund').value;
    
    if (name && email && amount && fund) {
        console.log('Donation submitted:', { name, email, amount, fund });
        showAlert(`Thank you for your generous donation of $${amount}! Your contribution will help HAKC continue its ministry.`, 'success');
        
        // Reset and hide form
        const donationForm = document.querySelector('#donationForm form');
        if (donationForm) {
            donationForm.reset();
        }
        hideDonationForm();
    }
}

// Alert Function
function showAlert(message, type = 'info') {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 20px 30px;
        border-radius: 8px;
        font-weight: 500;
        color: white;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 90%;
        word-break: break-word;
    `;
    
    // Set color based on type
    if (type === 'success') {
        alertDiv.style.backgroundColor = '#10b981';
    } else if (type === 'error') {
        alertDiv.style.backgroundColor = '#dc2626';
    } else {
        alertDiv.style.backgroundColor = '#3b82f6';
    }
    
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);
    
    // Remove after 4 seconds
    setTimeout(() => {
        alertDiv.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(alertDiv);
        }, 300);
    }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Scroll animations for elements
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    const elements = document.querySelectorAll('.info-card, .service-card, .event-card, .sermon-card, .method-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}

// Log to console that site is loaded
console.log('HAKC Website Loaded Successfully! 🙏');
