/**
 * Learn C++ Website - JavaScript
 * Provides smooth scrolling and copy-to-clipboard for code blocks
 */

// =====================================================
// Copy to Clipboard Functionality
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
    // Get all code blocks
    const codeBlocks = document.querySelectorAll('.code-block');

    codeBlocks.forEach(function(block) {
        // Get the copy button in this block
        const copyBtn = block.querySelector('.copy-btn');
        const codeElement = block.querySelector('code');

        // Add click event listener to copy button
        copyBtn.addEventListener('click', function() {
            copyToClipboard(codeElement, copyBtn);
        });
    });
});

/**
 * Copies code text to clipboard and provides visual feedback
 * @param {Element} codeElement - The code element to copy
 * @param {Element} button - The copy button for feedback
 */
function copyToClipboard(codeElement, button) {
    // Get the text content from the code block
    const text = codeElement.innerText;

    // Use the modern Clipboard API if available
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
            // Provide visual feedback
            showCopyFeedback(button);
        }).catch(function(err) {
            // Fallback for older browsers or if clipboard API fails
            fallbackCopyToClipboard(text, button);
        });
    } else {
        // Fallback for browsers without Clipboard API support
        fallbackCopyToClipboard(text, button);
    }
}

/**
 * Fallback method for copying to clipboard (for older browsers)
 * @param {string} text - The text to copy
 * @param {Element} button - The copy button for feedback
 */
function fallbackCopyToClipboard(text, button) {
    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);

    // Select and copy the text
    textarea.select();
    try {
        document.execCommand('copy');
        showCopyFeedback(button);
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }

    // Remove the temporary textarea
    document.body.removeChild(textarea);
}

/**
 * Shows visual feedback when code is copied
 * Changes button text temporarily and changes color
 * @param {Element} button - The copy button
 */
function showCopyFeedback(button) {
    // Store original button text
    const originalText = button.innerText;
    const originalBgColor = button.style.backgroundColor;

    // Change button appearance
    button.innerText = 'Copied!';
    button.style.backgroundColor = '#27ae60';
    button.style.borderColor = '#27ae60';
    button.style.color = '#ecf0f1';

    // Reset button after 2 seconds
    setTimeout(function() {
        button.innerText = originalText;
        button.style.backgroundColor = originalBgColor;
        button.style.borderColor = '';
        button.style.color = '';
    }, 2000);
}

// =====================================================
// Smooth Scrolling for Navigation Links
// =====================================================

/**
 * Handles smooth scrolling to sections when nav links are clicked
 * The scroll-behavior: smooth in CSS handles most of the work,
 * but this adds enhanced support and prevents default on anchor clicks
 */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        // Get the target element
        const href = this.getAttribute('href');

        // Don't prevent default for empty anchors
        if (href === '#') return;

        // Get the target element
        const targetElement = document.querySelector(href);

        // Only prevent default if target exists
        if (targetElement) {
            e.preventDefault();

            // Scroll to the target element
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Update the URL without jumping
            window.history.pushState(null, null, href);
        }
    });
});

// =====================================================
// Accessibility Enhancements
// =====================================================

/**
 * Add keyboard support for copy buttons (Enter and Space keys)
 */
document.addEventListener('keydown', function(e) {
    // Check if the focused element is a copy button
    const focusedElement = document.activeElement;

    if (focusedElement && focusedElement.classList.contains('copy-btn')) {
        // Trigger copy on Enter or Space key
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// =====================================================
// Optional: Analytics or Debug Logging
// =====================================================

/**
 * Log page view (optional - useful for tracking)
 * Replace with your actual analytics provider if needed
 */
console.log('Learn C++ Website Loaded Successfully');
