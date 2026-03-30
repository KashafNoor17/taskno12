//1. E-commerce Cart Total

let total$ = 0;

let items = parseInt(prompt("Enter number of items:"));

for (let i = 1; i <= items; i++) {
    let price = parseFloat(prompt("Enter price of item " + i + ":"));
    total$ += price;
}

console.log("Total Price:", total$);

//2. Discounted Price (10%)

let price = parseFloat(prompt("Enter price:"));
let discount$ = price * 0.10;
let finalPrice$ = price - discount$;

console.log("Final Price after 10% discount:", finalPrice$);

//3. Bill with 18% Tax

let amount = parseFloat(prompt("Enter total amount:"));
let tax$ = amount * 0.18;
let finalBill = amount + tax$;

console.log("Total Bill with Tax:", finalBill);

//4. BMI Calculator

let weight = parseFloat(prompt("Enter weight (kg):"));
let height = parseFloat(prompt("Enter height (meters):"));

let bmi = weight / (height ** 2);

console.log("BMI:", bmi);

//5. Monthly Salary After Tax

let salary = parseFloat(prompt("Enter monthly salary:"));
let tax = salary * 0.15;

let finalSalary = salary - tax;

console.log("Salary after tax:", finalSalary);

//6. Average Rating (5 Users)

let total = 0;

for (let i = 1; i <= 5; i++) {
    let rating = parseFloat(prompt("Enter rating " + i + ":"));
    total += rating;
}

let average = total / 5;

console.log("Average Rating:", average);

//7. Delivery Charge Calculator

let orderAmount = parseFloat(prompt("Enter order amount:"));
let delivery;

if (orderAmount > 3000) {
    delivery = 0;
} else if (orderAmount > 1000) {
    delivery = 100;
} else {
    delivery = 200;
}

console.log("Delivery Charge:", delivery);
console.log("Total Bill:", orderAmount + delivery);

//8. Simple Interest Calculator

let principal = parseFloat(prompt("Enter principal amount:"));
let rate = parseFloat(prompt("Enter rate (%):"));
let time = parseFloat(prompt("Enter time (years):"));

let interest = (principal * rate * time) / 100;

console.log("Simple Interest:", interest);

//9. Remaining Balance After Withdrawal

let balance = parseFloat(prompt("Enter current balance:"));
let withdraw = parseFloat(prompt("Enter withdrawal amount:"));

let remaining = balance - withdraw;

console.log("Remaining Balance:", remaining);

//10. Minutes to Hours Converter

let minutes = parseInt(prompt("Enter minutes:"));

let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;

console.log("Hours:", hours);
console.log("Minutes:", remainingMinutes);

//If-Else Programs
//1. Login System

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === "admin" && password === "1234") {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}

//2. Age Restriction Check

let age = parseInt(prompt("Enter your age:"));

if (age >= 18) {
    console.log("Access Allowed");
} else {
    console.log("Access Denied");
}

//3. Discount System

let order = parseFloat(prompt("Enter order amount:"));
let discount = 0;

if (order > 200) {
    discount = order * 0.20;
} else if (order > 100) {
    discount = order * 0.10;
}

let finalPrice = order - discount;

console.log("Final Price:", finalPrice);

//4. Student Grade Checker

let marks = parseFloat(prompt("Enter marks:"));

if (marks >= 80) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else if (marks >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

//5. Weather Advisory System

let weather = prompt("Enter weather (hot/cold/rainy):").toLowerCase();

if (weather === "hot") {
    console.log("Stay hydrated");
} else if (weather === "cold") {
    console.log("Wear warm clothes");
} else if (weather === "rainy") {
    console.log("Carry an umbrella");
} else {
    console.log("Invalid input");
}