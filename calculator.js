
const readline = require("readline-sync");
const chalk = require("chalk");

// Taking two numbers
let num1 = readline.questionFloat("Enter first number: ");
console.log("\nChoose an operation:");
console.log("1. Addition (+)");
console.log("2. Subtraction (-)");
console.log("3. Multiplication (*)");
console.log("4. Division (/)");
let choice = readline.question("Enter your choice (1-4): ");
// Display operations

let num2 = readline.questionFloat("Enter second number: ");

// Taking user choice


let result;

if (choice == "1") {
    result = num1 + num2;
    console.log(chalk.green("Addition = " + result));
}
else if (choice == "2") {
    result = num1 - num2;
    console.log(chalk.blue("Subtraction = " + result));
}
else if (choice == "3") {
    result = num1 * num2;
    console.log(chalk.yellow("Multiplication = " + result));
}
else if (choice == "4") {
    if (num2 == 0) {
        console.log(chalk.red("Cannot divide by zero!"));
    } else {
        result = num1 / num2;
        console.log(chalk.magenta("Division = " + result));
    }
}
else {
    console.log(chalk.red("Invalid choice!"));
}
