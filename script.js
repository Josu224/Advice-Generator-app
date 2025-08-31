// Grab the information we need from the html code
const adviceIdElem = document.getElementById('advice-id'); // Where the advice ID shows up
const adviceTextElem = document.getElementById('advice-text'); // Where the advice text goes
const diceBtn = document.getElementById('dice-btn'); // The magic dice button

// This function grabs advice from the API and updates the card
async function fetchAdvice() {
    try {
        // Disable the button  while we're loading
        diceBtn.disabled = true;
        // Go get some fresh advice after each click
        const response = await fetch('https://api.adviceslip.com/advice', {
            cache: 'no-cache' // Always get a new one
        });
        const data = await response.json();
        // Pop the advice and its ID onto the card
        adviceIdElem.textContent = data.slip.id;
        adviceTextElem.textContent = `"${data.slip.advice}"`;
    } catch (error) {
        // Oops, something went wrong
        adviceTextElem.textContent = 'Failed to fetch advice. Please try again.';
    } finally {
        // Button's back in action
        diceBtn.disabled = false;
    }
}

// When you click the dice get new advice
diceBtn.addEventListener('click', fetchAdvice);

// Get some advice as soon as the page loads
window.addEventListener('DOMContentLoaded', fetchAdvice);