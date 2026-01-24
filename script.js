/**
 * ezTimelapse Website JavaScript
 * Handles navigation, hash routing, and mobile menu functionality
 */

(function() {
    'use strict';

    // DOM Elements
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const sections = document.querySelectorAll('.section');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');

    /**
     * Initialize the application
     */
    function init() {
        // Handle initial hash on page load
        handleHashChange();

        // Listen for hash changes
        window.addEventListener('hashchange', handleHashChange);

        // Set up navigation click handlers
        setupNavigation();

        // Set up mobile menu
        setupMobileMenu();

        // Update copyright year dynamically
        updateCopyrightYear();
    }

    /**
     * Handle hash change events to show the correct section
     */
    function handleHashChange() {
        let hash = window.location.hash.slice(1); // Remove the # symbol

        // Default to 'home' if no hash or invalid hash
        if (!hash || !document.getElementById(hash)) {
            hash = 'home';
            // Update URL without triggering another hashchange
            history.replaceState(null, null, '#home');
        }

        showSection(hash);
    }

    /**
     * Show a specific section and update navigation state
     * @param {string} sectionId - The ID of the section to show
     */
    function showSection(sectionId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Show the target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Update navigation links
        updateNavLinks(sectionId);

        // Scroll to top of page smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Close mobile menu if open
        closeMobileMenu();
    }

    /**
     * Update the active state of navigation links
     * @param {string} activeSectionId - The ID of the active section
     */
    function updateNavLinks(activeSectionId) {
        // Update desktop nav links
        navLinks.forEach(link => {
            const linkSection = link.getAttribute('data-section');
            if (linkSection === activeSectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Update mobile nav links
        mobileLinks.forEach(link => {
            const linkSection = link.getAttribute('data-section');
            if (linkSection === activeSectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * Set up click handlers for navigation links
     */
    function setupNavigation() {
        // Desktop navigation
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavClick);
        });

        // Mobile navigation
        mobileLinks.forEach(link => {
            link.addEventListener('click', handleNavClick);
        });

        // Footer links
        const footerLinks = document.querySelectorAll('.footer-links a');
        footerLinks.forEach(link => {
            link.addEventListener('click', handleNavClick);
        });
    }

    /**
     * Handle navigation link clicks
     * @param {Event} event - The click event
     */
    function handleNavClick(event) {
        const href = this.getAttribute('href');

        // Only handle internal hash links
        if (href && href.startsWith('#')) {
            event.preventDefault();
            const sectionId = href.slice(1);

            // Update the URL hash (this will trigger handleHashChange)
            window.location.hash = sectionId;
        }
    }

    /**
     * Set up mobile menu toggle functionality
     */
    function setupMobileMenu() {
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.navbar') && !event.target.closest('.mobile-menu')) {
                closeMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }

    /**
     * Toggle the mobile menu open/closed
     */
    function toggleMobileMenu() {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');

        // Update accessibility attributes
        const isOpen = mobileMenu.classList.contains('active');
        mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    }

    /**
     * Close the mobile menu
     */
    function closeMobileMenu() {
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }

    /**
     * Update copyright year to current year
     */
    function updateCopyrightYear() {
        const copyrightElement = document.querySelector('.footer-copyright');
        if (copyrightElement) {
            const currentYear = new Date().getFullYear();
            copyrightElement.innerHTML = `&copy; ${currentYear} Benjamin Staab. All rights reserved.`;
        }
    }

    /**
     * Smooth scroll for anchor links within the page
     * (for any future in-page navigation needs)
     */
    function smoothScrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    /**
     * Add active class to nav link on scroll
     * (Optional enhancement for future use if sections become scrollable)
     */
    function handleScroll() {
        // This function is here for potential future enhancements
        // where multiple sections might be visible on the same page
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose some functions globally for debugging/testing if needed
    window.ezTimelapse = {
        showSection: showSection,
        closeMobileMenu: closeMobileMenu
    };

})();
