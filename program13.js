/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

// Program 13: Colored JSON

// What you'll learn: Display JSON data with syntax highlighting (keys, strings, numbers).

// ========================================
// PROGRAM 13: Colored JSON
// ========================================
console.log("\n=== PROGRAM 13: Colored JSON ===\n");
function program13_coloredJSON() {
const blue = '\x1b[34m';
const green = '\x1b[32m';
const yellow = '\x1b[33m';
const reset = '\x1b[0m';
const data = {
name: "John Doe",
age: 30,
isActive: true
};
console.log("{");
console.log(` ${blue}"name"${reset}: ${green}"${data.name}"${reset},`);
console.log(` ${blue}"age"${reset}: ${yellow}${data.age}${reset},`);
console.log(` ${blue}"isActive"${reset}: ${yellow}${data.isActive}${reset}`);
console.log("}");
}
program13_coloredJSON();