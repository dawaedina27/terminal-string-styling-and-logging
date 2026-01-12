/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 9: Error Handler

// What you'll learn: Create detailed error messages with type, message, and details.

// ========================================
// PROGRAM 9: Error Handler
// ========================================
console.log("\n=== PROGRAM 9: Error Handler ===\n");
function program9_errorHandler() {
const red = '\x1b[31m';
const yellow = '\x1b[33m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';
function handleError(errorType, message, details) {
console.log(`\n${red}${bold}ERROR:${reset} ${errorType}`);
console.log(`${yellow}Message:${reset} ${message}`);
if (details) {
console.log(`${yellow}Details:${reset} ${details}`);
}
}
handleError("TypeError", "Cannot read property 'name' of undefined", "Line 42");
handleError("ConnectionError", "Failed to connect to database", "Timeout after 5000ms");
}
program9_errorHandler();