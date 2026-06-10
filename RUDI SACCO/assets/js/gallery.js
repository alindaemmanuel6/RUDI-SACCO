/**
 * RUDI SACCO Website - Gallery Functionality
 * This script handles image filtering and the lightbox modal viewer.
 */

let currentLightboxIndex = 0; // Tracks the current image in the lightbox
let filteredItems = [];       // Stores the currently visible items for lightbox navigation

/**
 * filterGallery
 * Filters the gallery items based on the selected category.
 * @param {string} category - The category to show ('all', 'events', 'team', etc.).
 */
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-btn');

    // Update active state of filter buttons
    buttons.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Show or hide items based on the category
    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });

    // Refresh the list of visible items for the lightbox
    updateFilteredItems();
}

/**
 * updateFilteredItems
 * Updates the 'filteredItems' array with all currently visible gallery items.
 */
function updateFilteredItems() {
    filteredItems = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
}

/**
 * openLightbox
 * Opens the lightbox modal and displays the clicked image and its info.
 * @param {HTMLElement} element - The gallery item element that was clicked.
 */
function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const image = element.querySelector('img');
    const title = element.querySelector('.overlay-content h3').textContent;
    const category = element.querySelector('.overlay-content p').textContent;

    // Set the lightbox content
    document.getElementById('lightbox-image').src = image.src;
    document.getElementById('lightbox-title').textContent = title;
    document.getElementById('lightbox-category').textContent = category;

    // Show the lightbox
    lightbox.classList.add('active');

    // Track the index of the current item for navigation
    currentLightboxIndex = filteredItems.indexOf(element);
}

/**
 * closeLightbox
 * Hides the lightbox modal.
 */
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
    }
}

/**
 * nextLightbox / prevLightbox
 * Navigates to the next or previous image in the filtered gallery.
 */
function nextLightbox() {
    if (filteredItems.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredItems.length;
    openLightbox(filteredItems[currentLightboxIndex]);
}

function prevLightbox() {
    if (filteredItems.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    openLightbox(filteredItems[currentLightboxIndex]);
}

/**
 * Event Listeners
 * Sets up global listeners for closing the lightbox and keyboard navigation.
 */
document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    
    if (lightbox) {
        // Close lightbox when clicking on the background (outside the image)
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard support: Arrow keys for navigation, Escape to close
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'ArrowRight') nextLightbox();
            else if (e.key === 'ArrowLeft') prevLightbox();
            else if (e.key === 'Escape') closeLightbox();
        }
    });

    // Initialize the list of items
    updateFilteredItems();
});
