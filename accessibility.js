// File: accessibility.js

document.addEventListener('DOMContentLoaded', function() {

    const accessibilityWidget = document.querySelector('.accessibility-widget');
    const widgetHeader = document.querySelector('.widget-header');

    // --- Simplified Widget Open/Close Logic ---
    // This new logic is much more reliable and solves the disappearing issue.
    if (accessibilityWidget && widgetHeader) {
        // Add the 'minimized' class when the page loads so it starts closed.
        accessibilityWidget.classList.add('minimized');

        // When the header is clicked, simply toggle the 'minimized' class.
        widgetHeader.addEventListener('click', () => {
            accessibilityWidget.classList.toggle('minimized');
        });
    }

    // --- Widget Internal Buttons Logic ---
    const invertColorsToggle = document.getElementById('invert-colors-toggle');
    const increaseContrastToggle = document.getElementById('increase-contrast-toggle');
    const changeTextSizeBtn = document.getElementById('change-text-size-btn');
    const voiceAssistantBtn = document.getElementById('voice-assistant-btn');
    const rootElement = document.documentElement; // Target <html> for global styles

    // Invert Colors
    if (invertColorsToggle) {
        invertColorsToggle.addEventListener('click', function(event) {
            // Prevents the page from jumping to the top on click
            event.preventDefault();
            rootElement.classList.toggle('invert-colors');
            this.querySelector('.toggle-switch').classList.toggle('active');
        });
    }

    // Increase Contrast
    if (increaseContrastToggle) {
        increaseContrastToggle.addEventListener('click', function(event) {
            // Prevents the page from jumping to the top on click
            event.preventDefault();
            rootElement.classList.toggle('high-contrast');
            this.querySelector('.toggle-switch').classList.toggle('active');
        });
    }

    // Change Text Size
    if (changeTextSizeBtn) {
        let textSizeState = 0; // 0 = normal, 1 = large, 2 = xlarge
        changeTextSizeBtn.addEventListener('click', function(event) {
            // Prevents the page from jumping to the top on click
            event.preventDefault();
            
            textSizeState = (textSizeState + 1) % 3; // Cycle through 0, 1, 2
            
            // Always remove classes first to reset
            rootElement.classList.remove('text-large', 'text-xlarge');
            
            if (textSizeState === 1) {
                rootElement.classList.add('text-large');
            } else if (textSizeState === 2) {
                rootElement.classList.add('text-xlarge');
            }
            // If textSizeState is 0, no class is added (back to normal)
        });
    }

    // Voice Assistant
    if (voiceAssistantBtn) {
        voiceAssistantBtn.addEventListener('click', function(event) {
            // Prevents the page from jumping to the top on click
            event.preventDefault();
            // Your voice assistant logic can go here
            alert('Voice Assistant feature coming soon!'); 
        });
    }
});