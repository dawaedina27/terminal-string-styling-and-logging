/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 7: Status Messages

// What you'll learn: Display status messages with colored symbols (✓, ✗, ⋯).

// ========================================
// PROGRAM 7: Status Messages
// ========================================
console.log("\n=== PROGRAM 7: Status Messages ===\n");
function program7_statusMessages() {
const green = '\x1b[32m';
const red = '\x1b[31m';
const yellow = '\x1b[33m';
const reset = '\x1b[0m';
function status(message, type) {
const symbols = {
success: `${green}✓${reset}`,
error: `${red}✗${reset}`,
pending: `${yellow}⋯${reset}`
};
console.log(`${symbols[type]} ${message}`);
}
status("Server started successfully", "success");
status("Database connection established", "success");
status("Waiting for user input", "pending");
status("Failed to load plugin", "error");
status("Configuration file missing", "error");
}
program7_statusMessages();