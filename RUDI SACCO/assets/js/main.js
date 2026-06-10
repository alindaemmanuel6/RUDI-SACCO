/**
 * RUDI SACCO Website - Main JavaScript
 * This file handles global functionality like mobile navigation, smooth scrolling,
 * active link highlighting, and the back-to-top button.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /**
     * Mobile Menu Toggle
     * Toggles the 'active' class on the navigation links when the hamburger menu is clicked.
     */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    /**
     * Smooth Scrolling for Anchor Links
     * Intercepts clicks on links starting with '#' and scrolls smoothly to the target element.
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * Active Link Highlighting
     * Compares the current URL with the navigation links and adds the 'active' class to the matching link.
     */
    const currentLocation = location.href;
    const menuItem = document.querySelectorAll('.nav-links a');
    menuItem.forEach(item => {
        if (item.href === currentLocation) {
            item.classList.add('active');
        }
    });
});

/**
 * Back to Top Functionality
 * Handles the visibility and click event of the back-to-top button.
 */

// Listen for scroll events to show/hide the button
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    const backToTopBtn = document.getElementById("backToTop");
    if (backToTopBtn) {
        // Show button if user has scrolled down more than 300px
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    }
}

/**
 * topFunction
 * Scrolls the window back to the very top smoothly.
 * Called by the onclick attribute of the back-to-top button.
 */
function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
