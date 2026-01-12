/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 6: Progress Bar

// What you'll learn: Create an animated progress bar that updates in real-time.

// Note: This program has a delay and is commented out by default. Uncomment to see the animation!

// ========================================
// PROGRAM 6: Progress Bar
// ========================================
console.log("\n=== PROGRAM 6: Progress Bar ===\n");
async function program6_progressBar() {
const green = '\x1b[32m';
const reset = '\x1b[0m';
function showProgress(percent, label) {
const filled = Math.floor(percent / 2);
const empty = 50 - filled;
const bar = '█'.repeat(filled) + '░'.repeat(empty);
process.stdout.write(`\r${green}${bar}${reset} ${percent}% - ${label}`);
}
console.log("Downloading file...");
for (let i = 0; i <= 100; i += 10) {
showProgress(i, "Please wait...");
await new Promise(resolve => setTimeout(resolve, 200));
}
console.log("\n✓ Download complete!");
}
// Uncomment to run (it has a delay):
    program6_progressBar();