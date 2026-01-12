/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 4: Background Colors

// What you'll learn: How to add background colors to text and combine with foreground colors.

// ========================================
// PROGRAM 4: Background Colors
// ========================================

console.log("\n=== PROGRAM 4: Background Colors ===\n");
function program4_backgrounds() {

// ANSI bacground colors from 40 to 47

const bgRed = '\x1b[41m';
const bgGreen = '\x1b[42m';
const bgYellow = '\x1b[43m';
const bgBlue = '\x1b[44m';
const bgBlack = '\x1b[45m';

// foreground/text color 30 to 37

const black = '\x1b[30m';
const red = '\x1b[31m';
const green = '\x1b[32m';
const yellow = '\x1b[33m';
const blue = '\x1b[34m';
const magenta = '\x1b[35m';
const cyan = '\x1b[36m';
const white = '\x1b[37m';



//reset
const reset = '\x1b[0m';


console.log(`${bgRed}${white} Red Background and white text color${reset}`);
console.log(`${bgGreen}${black} Green Background and black text color ${reset}`);
console.log(`${bgYellow}${black} Yellow Background and black text color${reset}`);
console.log(`${bgBlue}${white} Blue Background and white text color${reset}`);
console.log(`${bgBlack}${white} Black Background and white text color${reset}`);

const blackbgBlack = '\x1b[30m\x1b[45m';
console.log(`${blackbgBlack} Black background and black text color, without reset`);
console.log(`${blackbgBlack} Black background and black text color, with reset${reset}`);
}
program4_backgrounds();