// Global State Context Variables
let currentSlideIndex = 0;

// On Window Initialization
window.onload = function() {
    initSlider();
    loadFromLocalStorage();
    setupMobileNavbar();
};

/* --- 1. Responsive Navbar Toggle Logic --- */
function setupMobileNavbar() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

/* --- 2. Single Page Navigation Routing Simulation --- */
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show targeted section
    document.getElementById(sectionId).classList.add('active');
    
    // Close mobile menu layout if open
    document.getElementById('navLinks').classList.remove('show');
}

/* --- 3. Home Page - Simple Image Slider Controller --- */
function initSlider() {
    showSlides(currentSlideIndex);
}

function changeSlide(n) {
    showSlides(currentSlideIndex += n);
}

function showSlides(n) {
    const slides = document.querySelectorAll('.slide');
    if (n >= slides.length) { currentSlideIndex = 0; }
    if (n < 0) { currentSlideIndex = slides.length - 1; }
    
    slides.forEach(slide => slide.classList.remove('active'));
    slides[currentSlideIndex].classList.add('active');
}

/* --- 4. Services Page - Text-Based Live Client Filter (Search Bar) --- */
function searchServices() {
    // Force view routing swap back to services page if executing from global scope search bar
    showSection('services');
    
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach(item => {
        const metadata = item.getAttribute('data-name');
        const textContent = item.textContent.toLowerCase();
        
        if (metadata.includes(query) || textContent.includes(query)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

/* --- 5. Contact Page - Form Structural Validation --- */
function handleFormSubmit(event) {
    event.preventDefault(); // Halt default HTTP submission route logic
    
    // Fetch input nodes
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    let isValid = true;
    
    // Regex validation constraints
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Structural Field Inspections
    if (nameInput.value.trim().length < 3) {
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('nameError').style.display = 'none';
    }
    
    if (!emailPattern.test(emailInput.value.trim())) {
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('emailError').style.display = 'none';
    }
    
    if (messageInput.value.trim() === "") {
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('messageError').style.display = 'none';
    }
    
    if (isValid) {
        const formData = {
            clientName: nameInput.value.trim(),
            clientEmail: emailInput.value.trim(),
            projectBrief: messageInput.value.trim(),
            submittedAt: new Date().toLocaleString()
        };
        
        // Execute Storage Operation
        saveToLocalStorage(formData);
        document.getElementById('contactForm').reset();
        alert('Validation Successful! Project requirements logged into Local Storage.');
    }
}

/* --- 6. Local Storage Persistence Controls --- */
function saveToLocalStorage(dataObject) {
    localStorage.setItem('freelanceProjectData', JSON.stringify(dataObject));
    loadFromLocalStorage();
}

function loadFromLocalStorage() {
    const displayBox = document.getElementById('storageDisplay');
    const locallyStoredData = localStorage.getItem('freelanceProjectData');
    
    if (locallyStoredData) {
        const formattedData = JSON.parse(locallyStoredData);
        displayBox.textContent = JSON.stringify(formattedData, null, 4);
    } else {
        displayBox.textContent = "No data saved yet.";
    }
}

function clearSavedData() {
    localStorage.removeItem('freelanceProjectData');
    loadFromLocalStorage();
}