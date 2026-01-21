// 1. TYPING EFFECT (Runs on load)
const textToType = "Entering Hawkins Lab Database...";
const typeContainer = document.getElementById('typing-text');
let charIndex = 0;

function typeWriter() {
    if (charIndex < textToType.length) {
        typeContainer.innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100); // Speed of typing
    }
}
// Start typing when page loads
window.onload = typeWriter;


// 2. DIMENSION TOGGLE (Dark Mode / Upside Down Mode)
const toggle = document.getElementById('dimension-toggle');
const body = document.body;
const spores = document.getElementById('spores');

toggle.addEventListener('change', () => {
    if(toggle.checked) {
        // Switch to Upside Down
        body.classList.add('upside-down');
        body.classList.remove('hawkins-mode');
        spores.style.display = 'block';
        typeContainer.innerText = "WARNING: ENTERING THE UPSIDE DOWN";
    } else {
        // Switch back to Hawkins
        body.classList.remove('upside-down');
        body.classList.add('hawkins-mode');
        spores.style.display = 'none';
        typeContainer.innerText = "Welcome back to Hawkins.";
    }
});


// 3. FORM VALIDATION
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('success-msg');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page from reloading

    // Get values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Get error elements
    const nameErr = document.getElementById('name-error');
    const emailErr = document.getElementById('email-error');
    const msgErr = document.getElementById('message-error');

    // Reset errors
    nameErr.style.display = 'none';
    emailErr.style.display = 'none';
    msgErr.style.display = 'none';
    let isValid = true;

    // Validate Name
    if (name === "") {
        nameErr.innerText = "Agent identity required.";
        nameErr.style.display = 'block';
        isValid = false;
    }

    // Validate Email (must contain @)
    if (!email.includes('@') || email.length < 5) {
        emailErr.innerText = "Invalid radio frequency (@ required).";
        emailErr.style.display = 'block';
        isValid = false;
    }

    // Validate Message
    if (message.length < 10) {
        msgErr.innerText = "Transmission too short (min 10 chars).";
        msgErr.style.display = 'block';
        isValid = false;
    }

    // If all valid
    if (isValid) {
        successMsg.style.display = 'block';
        contactForm.reset();
        
        // Hide success message after 3 seconds
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 3000);
    }
});