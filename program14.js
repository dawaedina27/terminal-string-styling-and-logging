/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 14: Box Messages

// What you'll learn: Create boxed messages with borders for important announcements.

// ========================================
// PROGRAM 14: Box Messages
// ========================================
console.log("\n=== PROGRAM 14: Box Messages ===\n");
function program14_boxMessages() {
const cyan = '\x1b[36m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';
function box(message, color = cyan) {
const line = '─'.repeat(message.length + 2);
console.log(`${color}${bold}┌${line}┐${reset}`);
console.log(`${color}${bold}│${reset} ${message} ${color}${bold}│${reset}`);
console.log(`${color}${bold}└${line}┘${reset}`);
}
box("Welcome to the Application!");
console.log();
box("Successfully saved!", '\x1b[32m');
}
program14_boxMessages();