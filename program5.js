/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

//Program 5: Menu System

// What you'll learn: Create a styled menu interface with borders and colors.

// ========================================
// PROGRAM 5: Menu System
// ========================================

console.log("\n=== PROGRAM 5: Menu System ===\n");
function program5_menuSystem() {
const cyan = '\x1b[36m';
const green = '\x1b[32m';
const yellow = '\x1b[33m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';
console.log(`${cyan}${bold}╔════════════════════════════╗${reset}`);
console.log(`${cyan}${bold}║ MAIN MENU ║${reset}`);
console.log(`${cyan}${bold}╚════════════════════════════╝${reset}`);
console.log(`${green}1.${reset} Start Game`);
console.log(`${green}2.${reset} Settings`);
console.log(`${green}3.${reset} High Scores`);
console.log(`${yellow}4.${reset} Exit`);

console.log(`${green}${bold}******************************${reset}`);
console.log(`${green}${bold}***                        ***${reset}`);
console.log(`${green}${bold}***    MAIN MENU           ***${reset}`);
console.log(`${green}${bold}***                        ***${reset}`);
console.log(`${green}${bold}******************************${reset}`);

}
program5_menuSystem();
