# Week 3 Project: Stranger Things Interactive Portfolio
**Theme:** 80s Sci-Fi Horror / The Upside Down

## Project Overview
This project adds JavaScript interactivity to my portfolio. It features a unique "Dimension Toggle" that switches the visual theme from "Hawkins" (Normal) to "The Upside Down" (Dark/Inverted) using DOM manipulation and CSS filters. It also includes rigorous form validation and a dynamic typewriter effect.

## Features
1.  **Dimension Toggle (Dark Mode):** -   *Logic:* Toggles a CSS class (`.upside-down`) on the body.
    -   *Effect:* Uses `hue-rotate(180deg)` to invert Red colors to Blue/Cyan and adds a floating spore particle overlay.
2.  **Form Validation:**
    -   Validates Name, Email (must include '@'), and Message length.
    -   Prevents submission and shows errors in standard HTML elements if validation fails.
3.  **Typewriter Effect:**
    -   A recursive JavaScript function (`typeWriter`) that prints text character-by-character on page load.

## Setup Instructions
1.  Clone repo: `git clone [URL]`
2.  Open `index.html`.
3.  Flip the switch in the top right corner to enter the Upside Down.

## Testing Evidence
-   **Validation:** Clicking "Send Transmission" empty triggers "Agent identity required."
-   **Toggle:** Clicking the switch instantly changes the background color and text color spectrum.