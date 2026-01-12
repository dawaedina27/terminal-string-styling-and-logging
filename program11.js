/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 11: Loading Animation

// What you'll learn: Create a spinning loading animation with different frames.

// Note: This program has a 3-second animation and is commented out by default. Uncomment to see it!

// ========================================
// PROGRAM 11: Loading Animation
// ========================================
console.log("\n=== PROGRAM 11: Loading Animation ===\n");
async function program11_loadingAnimation() {
const cyan = '\x1b[36m';
const reset = '\x1b[0m';
const frames = ['', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

let i = 0;
console.log("Loading animation demo:");
const interval = setInterval(() => {
process.stdout.write(`\r${cyan}${frames[i]}${reset} Loading...`);
i = (i + 1) % frames.length;
}, 100);
setTimeout(() => {
clearInterval(interval);
process.stdout.write('\r✓ Complete! \n');
}, 3000);
}
// Uncomment to run (it has a 3-second animation):

program11_loadingAnimation();