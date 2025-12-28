// ============================================
// Restaurant Data (EASY TO UPDATE FOR NEW RESTAURANTS)
// ============================================
const restaurantData = {
    name: "Casa Mia Italian Restaurant",
    tagline: "Authentic Italian Cuisine in Kigali, Rwanda",
    phone: "+250 787 065 050",
    whatsapp: "+250787065050",
    email: "info@casamiarestaurant.com",
    address: "KG 628 St, Kigali, Rwanda",
    googleMapsLink: "https://maps.google.com/?q=KG+628+St,+Kigali,+Rwanda",
    website: "https://casamiarestaurant.com",
    instagram: "https://instagram.com/casamiarestaurant",
    
    hours: {
        everyday: "Every Day: 7:00 AM – 11:30 PM",
        kitchenClose: "Kitchen closes at 10:30 PM"
    },
    
    rating: {
        stars: 4.4,
        count: 78,
        rank: "#19 Best in Northern Province"
    },
    
    businessLunch: {
        price: "12,000 RWF",
        description: "Weekday lunch set includes pasta and dessert, menu changes weekly"
    }
};

// ============================================
// DOM Elements
// ============================================
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mainNav = document.querySelector('.main-nav');
const menuCategoryBtns = document.querySelectorAll('.category-btn');
const menuCategories = document.querySelectorAll('.menu-category');
const galleryTrack = document.querySelector('.gallery-track');
const galleryPrev = document.querySelector('.gallery-prev');
const galleryNext = document.querySelector('.gallery-next');
const reservationForm = document.getElementById('reservation-form');
const reservationSuccess = document.getElementById('reservation-success');
const newReservationBtn = document.getElementById('new-reservation');
const currentYearSpan = document.getElementById('current-year');
const galleryBtn = document.querySelector('.gallery-btn');

// ============================================
// Mobile Navigation Toggle
// ============================================
mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-list a, .btn-reserve').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// ============================================
// Menu Category Switching
// ============================================
menuCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        menuCategoryBtns.forEach(b => b.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Get category from data attribute
        const category = btn.getAttribute('data-category');
        
        // Hide all menu categories
        menuCategories.forEach(cat => {
            cat.classList.remove('active');
        });
        
        // Show selected category
        document.getElementById(category).classList.add('active');
    });
});

// ============================================
// Image Gallery Carousel
// ============================================
let galleryPosition = 0;
const galleryItemWidth = 300;
const galleryGap = 16; // 1rem in pixels

function updateGalleryPosition() {
    galleryTrack.style.transform = `translateX(-${galleryPosition}px)`;
}

galleryNext.addEventListener('click', () => {
    const galleryContainer = document.querySelector('.gallery-container');
    const maxScroll = galleryTrack.scrollWidth - galleryContainer.offsetWidth;
    galleryPosition = Math.min(galleryPosition + galleryItemWidth + galleryGap, maxScroll);
    updateGalleryPosition();
});

galleryPrev.addEventListener('click', () => {
    galleryPosition = Math.max(galleryPosition - galleryItemWidth - galleryGap, 0);
    updateGalleryPosition();
});

// Gallery button functionality
galleryBtn.addEventListener('click', () => {
    alert('In a real implementation, this would open a full photo gallery. Currently showing 6 sample images from Pexels.');
});

// Touch support for mobile gallery swipe
let touchStartX = 0;
let touchEndX = 0;

galleryTrack.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

galleryTrack.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    
    if (touchStartX - touchEndX > swipeThreshold) {
        // Swipe left - next
        galleryNext.click();
    }
    
    if (touchEndX - touchStartX > swipeThreshold) {
        // Swipe right - previous
        galleryPrev.click();
    }
}

// ============================================
// Reservation Form Handling
// ============================================
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(reservationForm);
        const reservation = Object.fromEntries(formData);
        
        // In a real application, you would send this data to a server
        console.log('Reservation submitted for Casa Mia:', reservation);
        
        // Show success message
        reservationForm.style.display = 'none';
        reservationSuccess.style.display = 'block';
        
        // Scroll to success message
        reservationSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// New reservation button
if (newReservationBtn) {
    newReservationBtn.addEventListener('click', () => {
        reservationSuccess.style.display = 'none';
        reservationForm.style.display = 'block';
        reservationForm.reset();
        
        // Set default date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        document.getElementById('date').valueAsDate = tomorrow;
        
        // Scroll back to form
        reservationForm.scrollIntoView({ behavior: 'smooth' });
    });
}

// ============================================
// Form Validation & Enhancement
// ============================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        // Format phone number as user types for Rwanda
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('250')) {
            value = value.substring(3);
        }
        
        if (value.length > 0) {
            e.target.value = '+250 ' + value;
        }
    });
}

// Set minimum date to today for reservation
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Set default to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.valueAsDate = tomorrow;
}

// Special occasion field
const occasionSelect = document.getElementById('occasion');
const notesTextarea = document.getElementById('notes');

if (occasionSelect && notesTextarea) {
    occasionSelect.addEventListener('change', (e) => {
        if (e.target.value === 'proposal') {
            notesTextarea.placeholder = "Tell us about your plans, decoration preferences, any special requests...";
        } else if (e.target.value === 'anniversary') {
            notesTextarea.placeholder = "Anniversary details, celebration preferences, special requests...";
        } else {
            notesTextarea.placeholder = "Allergies, seating preferences, decoration requests...";
        }
    });
}

// ============================================
// Smooth Scrolling for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === "#") return;
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Update Current Year in Footer
// ============================================
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}

// ============================================
// Sticky Header Shadow on Scroll
// ============================================
window.addEventListener('scroll', () => {
    const header = document.querySelector('.sticky-header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(46, 58, 45, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(46, 58, 45, 0.08)';
    }
});

// ============================================
// Responsive Image Loading Optimization
// ============================================
function optimizeImagesForViewport() {
    const images = document.querySelectorAll('img');
    const viewportWidth = window.innerWidth;
    
    images.forEach(img => {
        // For very small screens, we could load smaller images
        // In this implementation, we're using the same images but
        // in a real app you might want different image sizes
        if (viewportWidth < 768) {
            img.loading = 'lazy'; // Enable lazy loading on mobile
        }
    });
}

// ============================================
// Initialize on DOM Load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log(`${restaurantData.name} website loaded successfully!`);
    console.log(`Restaurant data: ${JSON.stringify(restaurantData, null, 2)}`);
    
    // Initialize images for viewport
    optimizeImagesForViewport();
    
    // Add loading animation to menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-in');
    });
    
    // Set current year in footer
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});

// ============================================
// Window Resize Handling for Responsiveness
// ============================================
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        optimizeImagesForViewport();
        
        // Reset gallery position on resize
        if (window.innerWidth < 768) {
            galleryPosition = 0;
            updateGalleryPosition();
        }
    }, 250);
});