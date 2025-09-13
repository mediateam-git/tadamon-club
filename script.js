// File: script.js

// FIX: All code is now inside one DOMContentLoaded listener.
document.addEventListener('DOMContentLoaded', () => {

    // --- CAROUSEL ARROWS SCRIPT (for Matches & News) ---
    const allCarouselSections = document.querySelectorAll('.matches-section, .news-section');
    allCarouselSections.forEach(section => {
        const carousel = section.querySelector('.matches-carousel, .news-grid');
        const leftArrow = section.querySelector('.arrow-btn.left');
        const rightArrow = section.querySelector('.arrow-btn.right');
        
        if (carousel && leftArrow && rightArrow) {
            rightArrow.addEventListener('click', () => {
                const card = carousel.querySelector('.match-card, .info-card');
                if (card) {
                    const scrollAmount = card.offsetWidth + 20;
                    carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
                }
            });

            leftArrow.addEventListener('click', () => {
                const card = carousel.querySelector('.match-card, .info-card');
                if (card) {
                    const scrollAmount = card.offsetWidth + 20;
                    carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
                }
            });
        }
    });

    // --- LIVE TRIPOLI CLOCK SCRIPT ---
    function startTripoliClock() {
        const timerElement = document.querySelector('.timezone-bar .timer');
        if (timerElement) {
            setInterval(updateTime, 1000);
            updateTime(); 
        }

        function updateTime() {
            const now = new Date();
            const options = { timeZone: 'Africa/Tripoli', hour12: false, hour: 'numeric', minute: 'numeric', second: 'numeric' };
            const timeString = now.toLocaleString('en-US', options);
            const parts = timeString.split(':');
            
            let hour = parseInt(parts[0], 10);
            const minute = parts[1];
            const second = parts[2];

            const period = hour >= 12 ? 'مساءً' : 'صباحًا';

            if (hour > 12) {
                hour = hour - 12;
            } else if (hour === 0) {
                hour = 12;
            }
            
            const formattedHour = String(hour).padStart(2, '0');
            
            // FIX: Corrected the time format to Hour : Minute : Second
            const finalTime = `${second} : ${minute} : ${formattedHour} ${period}`;

            timerElement.textContent = finalTime;
        }
    }
    
    startTripoliClock();
    
    // ======== STORIES CAROUSEL & VIDEO LOGIC (CORRECTED) ========
    const storiesCarousel = document.querySelector('.stories-carousel');
    const storiesArrowLeft = document.getElementById('stories-arrow-left');
    const storiesArrowRight = document.getElementById('stories-arrow-right');
    const storyCards = document.querySelectorAll('.story-card');

    function setupStoriesCarousel() {
        if (!storiesCarousel || !storiesArrowLeft || !storiesArrowRight || storyCards.length === 0) {
            return;
        }

        // FIX: This robust logic prevents scrolling into a blank space.
        storiesArrowRight.addEventListener('click', () => {
            const cardWidth = storyCards[0].offsetWidth + 20;
            const scrollWidth = storiesCarousel.scrollWidth;
            const visibleWidth = storiesCarousel.offsetWidth;
            
            // Only scroll if there's more content to the right.
            if (storiesCarousel.scrollLeft < (scrollWidth - visibleWidth - 1)) { // -1 for rounding errors
                storiesCarousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        });

        storiesArrowLeft.addEventListener('click', () => {
            const cardWidth = storyCards[0].offsetWidth + 20;
            storiesCarousel.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });
        
        // --- VIDEO PLAYBACK LOGIC ---
        storyCards.forEach(card => {
            const playOverlay = card.querySelector('.play-overlay');
            const storyVideo = card.querySelector('.story-video');

            if (playOverlay && storyVideo) {
                playOverlay.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // IMPROVEMENT: Pause all other videos before playing a new one.
                    storyCards.forEach(otherCard => {
                        if (otherCard !== card) {
                            resetCard(otherCard);
                        }
                    });

                    card.classList.add('active');
                    storyVideo.play();
                });

                storyVideo.addEventListener('ended', () => {
                    resetCard(card);
                });

                storyVideo.addEventListener('pause', () => {
                    if (storyVideo.currentTime === 0 || storyVideo.ended) {
                        resetCard(card);
                    }
                });
            }
        });

        function resetCard(card) {
            const storyVideo = card.querySelector('.story-video');
            if (storyVideo) {
                card.classList.remove('active');
                storyVideo.pause();
                storyVideo.currentTime = 0;
            }
        }
    }

    setupStoriesCarousel();
    
});

// Existing matches carousel script (ensure this is present)
const matchesCarousel = document.querySelector('.matches-carousel');
const matchesRightArrow = document.querySelector('.matches-section .arrow-btn.right');
const matchesLeftArrow = document.querySelector('.matches-section .arrow-btn.left');

if (matchesCarousel && matchesRightArrow && matchesLeftArrow) {
    matchesRightArrow.addEventListener('click', () => {
        matchesCarousel.scrollBy({
            left: 320, // Adjust this value based on card width + gap
            behavior: 'smooth'
        });
    });

    matchesLeftArrow.addEventListener('click', () => {
        matchesCarousel.scrollBy({
            left: -320, // Adjust this value based on card width + gap
            behavior: 'smooth'
        });
    });
}

// Stories Carousel (ensure this is present and IDs match)
const storiesCarousel = document.querySelector('.stories-carousel');
const storiesRightArrow = document.getElementById('stories-arrow-right');
const storiesLeftArrow = document.getElementById('stories-arrow-left');

if (storiesCarousel && storiesRightArrow && storiesLeftArrow) {
    storiesRightArrow.addEventListener('click', () => {
        storiesCarousel.scrollBy({
            left: 280, // Adjust based on story card width + gap
            behavior: 'smooth'
        });
    });

    storiesLeftArrow.addEventListener('click', () => {
        storiesCarousel.scrollBy({
            left: -280, // Adjust based on story card width + gap
            behavior: 'smooth'
        });
    });
}


// NEW: Team Kits Carousel Script
const teamKitsCarousel = document.querySelector('.team-kits-carousel');
const teamKitsRightArrow = document.getElementById('team-kits-arrow-right');
const teamKitsLeftArrow = document.getElementById('team-kits-arrow-left');

if (teamKitsCarousel && teamKitsRightArrow && teamKitsLeftArrow) {
    teamKitsRightArrow.addEventListener('click', () => {
        teamKitsCarousel.scrollBy({
            left: 330, // Card width (280-300px) + gap (30px)
            behavior: 'smooth'
        });
    });

    teamKitsLeftArrow.addEventListener('click', () => {
        teamKitsCarousel.scrollBy({
            left: -330, // Card width (280-300px) + gap (30px)
            behavior: 'smooth'
        });
    });
}

// NEW: Awards Carousel Script
const awardsCarousel = document.querySelector('.awards-carousel');
const awardsRightArrow = document.getElementById('awards-arrow-right');
const awardsLeftArrow = document.getElementById('awards-arrow-left');

if (awardsCarousel && awardsRightArrow && awardsLeftArrow) {
    awardsRightArrow.addEventListener('click', () => {
        awardsCarousel.scrollBy({
            left: 230, // Card width (180-200px) + gap (30px)
            behavior: 'smooth'
        });
    });

    awardsLeftArrow.addEventListener('click', () => {
        awardsCarousel.scrollBy({
            left: -230, // Card width (180-200px) + gap (30px)
            behavior: 'smooth'
        });
    });
}

// Accessibility Widget - Text Resizer (If you have this, ensure it's here)
const changeTextSizeBtn = document.getElementById('change-text-size-btn');
let currentFontSize = 16; // Default font size

if (changeTextSizeBtn) {
    changeTextSizeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (currentFontSize === 16) {
            currentFontSize = 18; // Increase
        } else if (currentFontSize === 18) {
            currentFontSize = 20; // Increase more
        } else {
            currentFontSize = 16; // Reset
        }
        document.body.style.fontSize = `${currentFontSize}px`;
    });
}

// Accessibility Widget - Invert Colors (If you have this)
const invertColorsToggle = document.getElementById('invert-colors-toggle');
if (invertColorsToggle) {
    invertColorsToggle.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.toggle('invert-colors');
        invertColorsToggle.querySelector('.toggle-switch').classList.toggle('active');
    });
}

// Accessibility Widget - Increase Contrast (If you have this)
const increaseContrastToggle = document.getElementById('increase-contrast-toggle');
if (increaseContrastToggle) {
    increaseContrastToggle.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.toggle('high-contrast');
        increaseContrastToggle.querySelector('.toggle-switch').classList.toggle('active');
    });
}

// File: script.js

document.addEventListener('DOMContentLoaded', () => {

    // ... all your existing code for carousels, clock, etc. ...

    // --- ADDED: BACK TO TOP BUTTON LOGIC ---
    const backToTopButton = document.getElementById('back-to-top-btn');

    if (backToTopButton) {
        // Show or hide the button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Show button after scrolling 300px
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        // Smoothly scroll to the top when the button is clicked
        backToTopButton.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent the default jump-to-top action
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
});