/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

//Program 3: Text Styling Demo

//What you'll learn: Apply text styles like bold, dim, italic, and underline.



// Color range
// ========================================
// PROGRAM 3: Text Styling Demo
// ========================================
console.log("\n=== PROGRAM 3: Text Styling Demo ===\n");
function program3_textStyling() {
const bold = '\x1b[1m';
const yellow = `\x1b[33m`;
const dim = '\x1b[2m';
const italic = '\x1b[3m';
const blue = '\x1b[44m';
const underline = '\x1b[4m';
const reset = '\x1b[0m';
console.log(`${bold}${yellow}${blue}This is BOLD text${reset}`);
console.log(`${dim}This is DIM text${reset}`);
console.log(`${italic}This is ITALIC text${reset}`);
console.log(`${underline}This is UNDERLINED text${reset}`);
// Combine styles
const redBold = '\x1b[31m\x1b[1m';
console.log(`${redBold}This is BOLD and RED${reset}`);

const boldBlueItalic = '\x1b[1m\x1b[44m\x1b[3m';
console.log(`${boldBlueItalic} This is BOLD, BLUE background and ITALIC text${reset}`);
}

console.log(program3_textStyling());
