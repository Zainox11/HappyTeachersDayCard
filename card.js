// Get the card and key text elements
const card = document.getElementById('teachersCard');
const dynamicText = document.getElementById('dynamic-text');
const cardIcon = document.getElementById('cardIcon');
const messageElement = card.querySelector('.message');

// State tracking for the card
let isRevealed = false;

// --- Hover Interactivity ---
card.addEventListener('mouseenter', () => {
    // Subtle lift and icon animation on mouse enter
    cardIcon.style.transform = 'scale(1.1) rotate(-5deg)';
    cardIcon.style.color = '#4CAF50'; // Change icon color to green
});

card.addEventListener('mouseleave', () => {
    // Reset icon on mouse leave
    cardIcon.style.transform = 'scale(1)';
    // Only reset color if the card hasn't been permanently revealed
    if (!isRevealed) {
        cardIcon.style.color = '#ffb300';
    }
});

// --- Click Interactivity (The Special Reveal) ---
card.addEventListener('click', () => {
    if (!isRevealed) {
        // 1. Add the CSS class for the permanent visual change on the card itself
        card.classList.add('revealed');
        
        // 2. Add the CSS class to the body for the background color change
        document.body.classList.add('revealed-background'); 
        
        // 3. Update the main card message
        messageElement.innerHTML = `
            Thank you, Ms. Ayesha Bibi, for inspiring me to think critically and pursue knowledge. 
            You are a fantastic educator, and I wish you all the joy and happiness on this special day!
        `;
        
        // 4. Update the dynamic hint
        dynamicText.textContent = "Thank you for being the best! 🎉";
        dynamicText.style.color = '#e91e63'; // Set final text color to pink

        // 5. Set state
        isRevealed = true;

    } else {
        // Since this is a card, let's just show a final message instead of resetting
        dynamicText.textContent = "Enjoy your day! This message won't change again. 😊";
    }
});
