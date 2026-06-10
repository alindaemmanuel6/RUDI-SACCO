/**
 * RUDI SACCO Website - Contact Form Validation
 * This script handles form submission, input validation, and user feedback.
 */

/**
 * handleFormSubmit
 * Main entry point for form submission. Prevents default behavior and runs validation.
 * @param {Event} event - The form submission event.
 */
function handleFormSubmit(event) {
    event.preventDefault(); // Stop the page from refreshing
    
    // Clear any existing error messages
    clearErrors();
    
    // Retrieve values from form fields
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const category = document.getElementById('category').value;
    const message = document.getElementById('message').value.trim();
    
    let isValid = true; // Flag to track if the form is valid
    
    // Name Validation: Required and at least 3 characters
    if (name === '') {
        showError('nameError', 'Name is required');
        isValid = false;
    } else if (name.length < 3) {
        showError('nameError', 'Name must be at least 3 characters');
        isValid = false;
    }
    
    // Email Validation: Required and must match email format
    if (email === '') {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone Validation: Optional, but must be valid if provided
    if (phone !== '' && !isValidPhone(phone)) {
        showError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Subject Validation: Required and at least 5 characters
    if (subject === '') {
        showError('subjectError', 'Subject is required');
        isValid = false;
    } else if (subject.length < 5) {
        showError('subjectError', 'Subject must be at least 5 characters');
        isValid = false;
    }
    
    // Category Validation: Must select an option
    if (category === '') {
        showError('categoryError', 'Please select a category');
        isValid = false;
    }
    
    // Message Validation: Required and at least 10 characters
    if (message === '') {
        showError('messageError', 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    // If all checks pass, proceed to submit the form
    if (isValid) {
        submitForm();
    }
}

/**
 * showError
 * Displays an error message for a specific input field.
 * @param {string} elementId - The ID of the error span element.
 * @param {string} message - The error message to display.
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    const fieldId = elementId.replace('Error', '');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement && inputElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        inputElement.classList.add('error');
    }
}

/**
 * clearErrors
 * Removes all error messages and styling from the form.
 */
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const inputElements = document.querySelectorAll('input, textarea, select');
    
    errorMessages.forEach(error => {
        error.textContent = '';
        error.classList.remove('show');
    });
    
    inputElements.forEach(input => {
        input.classList.remove('error');
    });
}

/**
 * Validation Helpers
 * Regex-based checks for email and phone formats.
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
    return phoneRegex.test(phone);
}

/**
 * submitForm
 * Simulates form submission and provides success feedback to the user.
 */
function submitForm() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    // Collect data (in a real app, this would be sent to a server)
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    console.log('Form submitted successfully:', formData);
    
    // Show success message to the user
    if (formMessage) {
        formMessage.textContent = 'Thank you! Your message has been sent successfully. We will contact you soon.';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');
        
        // Reset the form fields
        form.reset();
        
        // Hide the success message after 5 seconds
        setTimeout(() => {
            formMessage.classList.remove('success');
            formMessage.textContent = '';
        }, 5000);
    }
}
