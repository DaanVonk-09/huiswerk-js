
const header = document.getElementById('javascript-header');

// Add a click event listener to the header
header.addEventListener('click', function() {
    // Check the current text color and toggle it
    if (header.style.color === 'blue') {
        header.style.color = '#333333'; // Revert to original color
    } else {
        header.style.color = 'blue'; // Change to new color
    }
});