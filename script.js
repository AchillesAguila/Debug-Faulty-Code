/**
 * DEBUGGING LAB SNIPPETS
 */

// --- SECTION 1: Syntax Errors (Step 2.1) ---
// Faulty Code:
// function sayHello(name) {
//    console.log("Hello, " + name)
//    if (name == "Admin" {  // Missing closing parenthesis
//        console.log("Welcome, Admin");
//    }
// }

// FIXED CODE:
function sayHello(name) {
    console.log("Hello, " + name);
    if (name == "Admin") { 
        console.log("Welcome, Admin");
    }
}

// --- SECTION 2: Runtime Errors (Step 2.2) ---
// Faulty Code:
// let user = null;
// console.log(user.name); // Cannot read property 'name' of null

// FIXED CODE (Defensive programming):
let user = { name: "Guest" }; 
console.log("User Name:", user.name);

// --- SECTION 3: Logic Errors & Console Debugging (Step 4.1) ---
function calculateTotal(price, tax) {
    console.log("Debugging - Price:", price, "Tax:", tax); // Step 4.1
    
    // Faulty Logic: Strings are being concatenated instead of added
    // let total = price + tax; 
    
    // FIXED CODE: Ensure numbers are used
    let total = Number(price) + Number(tax);
    return total;
}

console.log("Total Bill:", calculateTotal(100, 10));