/**
 * RUDI SACCO Website - Homepage Slider
 * This script manages the automatic and manual image slider on the homepage.
 */

let slideIndex = 1; // Tracks the current slide being displayed

/**
 * changeSlide
 * Increments or decrements the slide index and updates the display.
 * @param {number} n - The number of slides to move (1 for next, -1 for previous).
 */
function changeSlide(n) {
    showSlides(slideIndex += n);
}

/**
 * showSlides
 * Handles the logic for displaying the correct slide and hiding others.
 * @param {number} n - The index of the slide to show.
 */
function showSlides(n) {
    const slides = document.getElementsByClassName('slide');
    
    // Loop back to the first slide if at the end
    if (n > slides.length) {
        slideIndex = 1;
    }
    
    // Loop to the last slide if at the beginning
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    // Hide all slides by removing the 'active' class
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }
    
    // Show the current slide by adding the 'active' class
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].classList.add('active');
    }
}

/**
 * Initialization
 * Starts the slider and sets up the automatic transition.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Show the initial slide
    showSlides(slideIndex);
    
    // Automatically advance slides every 5 seconds (5000 milliseconds)
    setInterval(() => {
        changeSlide(1);
    }, 5000);
});
