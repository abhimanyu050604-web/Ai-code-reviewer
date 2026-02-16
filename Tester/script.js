// ✅ Fixed: Define variables before use
let price = 100;
let tax = 0.07;
let total = price + tax;

// ✅ Fixed: Added missing closing parenthesis ')'
function greet(name) {
    console.log("Hello " + name);
}

// ✅ Fixed: Changed assignment (=) to strict comparison (===)
let count = 5;
if (count === 10) {
    console.log("Count is ten");
}

// ✅ Fixed: Added a check to ensure the element exists before accessing properties
const titleElement = document.getElementById("title");
if (titleElement) {
    titleElement.innerText = "Updated";
}


// ### Summary of Changes:
// 1.  **Undefined Variables:** Added initial values for `price` and `tax`. In JavaScript, you cannot perform arithmetic on variables that haven't been declared or initialized.
// 2.  **Syntax Error:** Added the missing `)` in the `greet` function parameter list.
// 3.  **Logical Error:** Changed `count = 10` (which assigns 10 to count and always returns true) to `count === 10` (which checks for equality).
// 4.  **Null Safety:** Stored the result of `getElementById` in a constant and wrapped the update in an `if` block. This prevents the script from crashing if the "title" element is missing from the HTML.