/**
 * How to Run These Programs:
1. Copy any program code below
2. Save it to a file (e.g., practice.js)
3. Run with Node.js: node practice.js
4. Experiment by modifying colors, text, and styles!
Note: Programs 6 and 11 have animations with delays and are commented out. Uncomment them to see the animations!
 */

//Program 10: Table Display

// What you'll learn: Create formatted tables with borders and colored data.

// ========================================
// PROGRAM 10: Table Display
// ========================================

console.log("\n=== PROGRAM 10: Table Display ===\n");
function program10_tableDisplay() {
const cyan = '\x1b[36m';
const green = '\x1b[32m';
const yellow = '\x1b[33m';
const bold = '\x1b[1m';
const reset = '\x1b[0m';
const users = [
{ id: 1, name: "Alice", status: "Active" },
{ id: 2, name: "Bob", status: "Active" },
{ id: 3, name: "Charlie", status: "Inactive" }
];
// Header
console.log(`${cyan}${bold}┌──────┬─────────────┬──────────┐${reset}`);
console.log(`${cyan}${bold}│ ID │ Name │ Status │${reset}`);
console.log(`${cyan}${bold}├──────┼─────────────┼──────────┤${reset}`);
// Rows
users.forEach(user => {
const statusColor = user.status === "Active" ? green : yellow;
console.log(`│ ${user.id} │ ${user.name.padEnd(11)} │ ${statusColor}${user.status.padEnd(8)}${reset} │`);
});
// Footer
console.log(`${cyan}${bold}└──────┴─────────────┴──────────┘${reset}`);
}
program10_tableDisplay();