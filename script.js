// Custom JavaScript for Dental Clinic Landing Page

// Initialize tooltips
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    })
    
    // Form submission handling
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitAppointmentForm();
        });
    }
    
    const modalAppointmentForm = document.getElementById('modalAppointmentForm');
    if (modalAppointmentForm) {
        modalAppointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitModalAppointmentForm();
        });
    }
    
    // Newsletter form handling
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitNewsletterForm();
        });
    }
    
    // Add animation to elements when they come into view
    animateOnScroll();
    
    // Set minimum date for appointment forms
    setMinDate();
    
    // Add smooth scrolling for anchor links
    addSmoothScrolling();
    
    // Add navbar scroll effect
    addNavbarScrollEffect();
});

// Set minimum date for appointment forms to today
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
}

// Handle main appointment form submission
function submitAppointmentForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (!name || !email || !phone || !date || !time || !service) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (simple)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Appointment Booking:', { name, email, phone, date, time, service, message });
    
    // Show success message
    alert(`Thank you ${name}! Your appointment for ${getServiceName(service)} has been booked for ${formatDate(date)} at ${time}. We will confirm your booking shortly.`);
    
    // Reset form
    document.getElementById('appointmentForm').reset();
}

// Handle modal appointment form submission
function submitModalAppointmentForm() {
    const name = document.getElementById('modalName').value;
    const email = document.getElementById('modalEmail').value;
    const phone = document.getElementById('modalPhone').value;
    const date = document.getElementById('modalDate').value;
    const time = document.getElementById('modalTime').value;
    const service = document.getElementById('modalService').value;
    
    // Simple validation
    if (!name || !email || !phone || !date || !time || !service) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (simple)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Modal Appointment Booking:', { name, email, phone, date, time, service });
    
    // Show success message
    alert(`Thank you ${name}! Your appointment for ${getServiceName(service)} has been booked for ${formatDate(date)} at ${time}. We will confirm your booking shortly.`);
    
    // Reset form and close modal
    document.getElementById('modalAppointmentForm').reset();
    const modal = bootstrap.Modal.getInstance(document.getElementById('appointmentModal'));
    modal.hide();
}

// Handle newsletter form submission
function submitNewsletterForm() {
    const emailInput = document.querySelector('#newsletterForm input[type="email"]');
    const email = emailInput.value;
    
    // Simple validation
    if (!email) {
        alert('Please enter your email address.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In a real application, you would send this data to a server
    console.log('Newsletter Subscription:', { email });
    
    // Show success message
    alert('Thank you for subscribing to our newsletter! You will receive our next dental care tips and updates.');
    
    // Reset form
    document.getElementById('newsletterForm').reset();
}

// Get service name for confirmation message
function getServiceName(serviceKey) {
    const serviceNames = {
        'cleaning': 'Teeth Cleaning',
        'whitening': 'Teeth Whitening',
        'braces': 'Braces & Orthodontics',
        'implants': 'Dental Implants',
        'root-canal': 'Root Canal',
        'cosmetic': 'Cosmetic Dentistry',
        'checkup': 'General Checkup',
        'emergency': 'Emergency Care'
    };
    
    return serviceNames[serviceKey] || 'Dental Service';
}

// Format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Add animation when elements come into view
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fadeInUp');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe elements with animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
}

// Add smooth scrolling for anchor links
function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Don't prevent default for modal triggers
            if (this.getAttribute('data-bs-toggle') === 'modal') {
                return;
            }
            
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add navbar scroll effect
function addNavbarScrollEffect() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Trigger scroll event on load to set initial state
    window.dispatchEvent(new Event('scroll'));
}