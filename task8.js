//Task 1: Employee Salary Management

const employees = [
  { id: 1, name: "Rahul", salary: 25000 },
  { id: 2, name: "Kavin", salary: 50000 },
  { id: 3, name: "John", salary: 75000 }
];


// 1. Find employees whose salary is above ₹40,000
const above40000 = employees.filter(employee => employee.salary > 40000);
console.log("Employees with salary above ₹40,000:");
console.log(above40000);

// 2. Find the first employee whose salary is above ₹60,000
const above60000 = employees.find(employee => employee.salary > 60000);
console.log("\nFirst employee with salary above ₹60,000:");
console.log(above60000);

// 3. Calculate total company salary expense
const totalSalary = employees.reduce((total, employee) => total + employee.salary, 0);
console.log("\nTotal Company Salary Expense: ₹" + totalSalary);

// 4. Create a new array containing only employee names
const employeeNames = employees.map(employee => employee.name);
console.log("\nEmployee Names:");
console.log(employeeNames);

// Output:
// Employees with salary above ₹40,000:
// [
//   { id: 2, name: 'Kavin', salary: 50000 },
//   { id: 3, name: 'John', salary: 75000 }
// ]

// First employee with salary above ₹60,000:
// { id: 3, name: 'John', salary: 75000 }

// Total Company Salary Expense: ₹150000

// Employee Names:
// [ 'Rahul', 'Kavin', 'John' ]

// College Admission Form

//Task 2: College Admission Form
function checkAdmission(student) {
    if (student.age >= 18 && student.percentage >= 60) {
        return `${student.name} is Eligible for Admission.`;
    } else if (student.age < 18) {
        return `${student.name} is Not Eligible. Age must be 18 or above.`;
    } else if (student.percentage < 60) {
        return `${student.name} is Not Eligible. Percentage must be 60 or above.`;
    } else {
        return `${student.name} is Not Eligible.`;
    }
}

// Student Object
const student = {
    name: "Rahul",
    age: 19,
    percentage: 75
};

// Function Call
console.log(checkAdmission(student));

//output:
//Rahul is Eligible for Admission.

// Task 3: E-Commerce Cart

const cart = [
  { product: "Shoes", price: 2000, qty: 2 },
  { product: "Watch", price: 1500, qty: 1 },
  { product: "Bag", price: 1000, qty: 3 }
];

// Calculate total bill
const totalBill = cart.reduce((total, item) => {
  return total + item.price * item.qty;
}, 0);

console.log("Total Bill: ₹" + totalBill);

// Find the most expensive product
const expensiveProduct = cart.reduce((max, item) => {
  return item.price > max.price ? item : max;
});

console.log("Most Expensive Product:", expensiveProduct);

// Display all product names
const productNames = cart.map(item => item.product);

console.log("Product Names:", productNames);

// output:

// Total Bill: ₹8500

// Most Expensive Product:
// { product: 'Shoes', price: 2000, qty: 2 }

// Product Names:
// [ 'Shoes', 'Watch', 'Bag' ]

// Task 4: Traffic Fine System

let signal = "red"; // Change to "yellow" or "green"

switch (signal) {
  case "red":
    console.log("Signal: RED");
    console.log("Action: Stop");
    console.log("Fine for crossing red signal: ₹1000");
    break;

  case "yellow":
    console.log("Signal: YELLOW");
    console.log("Action: Get Ready / Slow Down");
    console.log("Fine for violating yellow signal: ₹500");
    break;

  case "green":
    console.log("Signal: GREEN");
    console.log("Action: Go");
    console.log("Fine: ₹0 (No violation)");
    break;

  default:
    console.log("Invalid Signal");
}


// output:

// (if signal = "red")
// Signal: RED
// Action: Stop
// Fine for crossing red signal: ₹1000

// (if signal = "yellow")
// Signal: YELLOW
// Action: Get Ready / Slow Down
// Fine for violating yellow signal: ₹500


// (if signal = "green")
// Signal: GREEN
// Action: Go
// Fine: ₹0 (No violation)

// Task 5: Student Result Processing

const students = [
  { name: "A", mark: 95 },
  { name: "B", mark: 45 },
  { name: "C", mark: 80 },
  { name: "D", mark: 30 }
];

// Find passed students (Marks >= 50)
const passedStudents = students.filter(student => student.mark >= 50);

// Find failed students (Marks < 50)
const failedStudents = students.filter(student => student.mark < 50);

// Create grade list
const gradeList = students.map(student => {
  let grade;

  if (student.mark >= 90) {
    grade = "A+";
  } else if (student.mark >= 80) {
    grade = "A";
  } else if (student.mark >= 70) {
    grade = "B";
  } else if (student.mark >= 50) {
    grade = "C";
  } else {
    grade = "Fail";
  }

  return {
    name: student.name,
    mark: student.mark,
    grade: grade
  };
});

console.log("Passed Students:", passedStudents);
console.log("Failed Students:", failedStudents);
console.log("Grade List:", gradeList);


// output:

// Passed Students:
// [
//   { name: 'A', mark: 95 },
//   { name: 'C', mark: 80 }
// ]

// Failed Students:
// [
//   { name: 'B', mark: 45 },
//   { name: 'D', mark: 30 }
// ]

// Grade List:
// [
//   { name: 'A', mark: 95, grade: 'A+' },
//   { name: 'B', mark: 45, grade: 'Fail' },
//   { name: 'C', mark: 80, grade: 'A' },
//   { name: 'D', mark: 30, grade: 'Fail' }
// ]


// Task 6: Online Food Delivery

function placeOrder(customerName, ...items) {
  console.log("Customer Name:", customerName);
  console.log("Ordered Items:", items);
  console.log("Total Items:", items.length);
}

// Function Call
placeOrder("Harish", "Pizza", "Burger", "French Fries", "Coke");

// output:

// Customer Name: Harish
// Ordered Items: [ 'Pizza', 'Burger', 'French Fries', 'Coke' ]
// Total Items: 4

// Task 7: Bank Account System

let balance = 10000;

// Deposit Function
function deposit(amount) {
  balance += amount;
  return balance;
}

// Withdraw Function
function withdraw(amount) {
  if (amount <= balance) {
    balance -= amount;
    return balance;
  } else {
    return "Insufficient Balance";
  }
}

// Check Balance Function
function checkBalance() {
  return balance;
}

// Function Calls
console.log("Current Balance: ₹" + checkBalance());

console.log("After Deposit: ₹" + deposit(2000));

console.log("After Withdrawal: ₹" + withdraw(3000));

console.log("Available Balance: ₹" + checkBalance());

// output:

// Current Balance: ₹10000
// After Deposit: ₹12000
// After Withdrawal: ₹9000
// Available Balance: ₹9000

// Task 8: Movie Ticket Booking

let bookedSeats = [];

// Book Seat Function
function bookSeat(seat) {
  if (bookedSeats.includes(seat)) {
    console.log("Seat", seat, "is already booked.");
  } else {
    bookedSeats.push(seat);
    console.log("Seat", seat, "booked successfully.");
  }
}

// Booking Seats
bookSeat("A1");
bookSeat("A2");
bookSeat("B1");
bookSeat("A1"); // Already booked

// Print All Booked Seats
console.log("\nBooked Seats:");
for (let i = 0; i < bookedSeats.length; i++) {
  console.log(bookedSeats[i]);
}


// output:

// Seat A1 booked successfully.
// Seat A2 booked successfully.
// Seat B1 booked successfully.
// Seat A1 is already booked.

// Booked Seats:
// A1
// A2
// B1

// Task 9: User Login Validation

let username = "Harish";
let password = "Harish@123";
let email = "harish@gmail.com";

// Username Validation
if (username.includes(" ")) {
  console.log("Invalid Username: Username should not contain spaces.");
} else {
  console.log("Username is valid.");
}

// Password Validation
if (password.length >= 8) {
  console.log("Password is valid.");
} else {
  console.log("Invalid Password: Minimum 8 characters required.");
}

// Email Validation
if (email.includes("@")) {
  console.log("Email is valid.");
} else {
  console.log("Invalid Email: Email must contain '@'.");
}


// output:

// Username is valid.
// Password is valid.
// Email is valid.


// Task 10: Product API Dashboard

fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(products => {
    // Display product titles
    console.log("Product Titles:");
    products.forEach(product => {
      console.log(product.title);
    });

    // Find products above ₹1000
    const expensiveProducts = products.filter(product => product.price > 1000);

    console.log("\nProducts Above ₹1000:");
    if (expensiveProducts.length > 0) {
      expensiveProducts.forEach(product => {
        console.log(product.title + " - ₹" + product.price);
      });
    } else {
      console.log("No products above ₹1000.");
    }

    // Count total products
    console.log("\nTotal Products:", products.length);
  })
  .catch(error => {
    console.log("Error:", error);
  });


// output:

// Product Titles:
// Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops
// Mens Casual Premium Slim Fit T-Shirts
// Mens Cotton Jacket
// Mens Casual Slim Fit
// John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet
// Solid Gold Petite Micropave
// White Gold Plated Princess
// Pierced Owl Rose Gold Plated Stainless Steel Double
// WD 2TB Elements Portable External Hard Drive
// SanDisk SSD PLUS 1TB Internal SSD
// Silicon Power 256GB SSD
// WD 4TB Gaming Drive for PlayStation 4
// Acer SB220Q Bi 21.5 inches Full HD Monitor
// Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor
// BIYLACLESEN Women's 3-in-1 Snowboard Jacket
// Lock and Love Women's Removable Hooded Faux Leather Moto Biker Jacket
// Rain Jacket Women Windbreaker
// MBJ Women's Solid Short Sleeve Boat Neck V
// Opna Women's Short Sleeve Moisture
// DANVOUY Women's T-Shirt Casual Cotton Short

// Products Above ₹1000:
// No products above ₹1000.

// Total Products: 20

// Task 11: Birthday Day Finder

let dob = "2002-06-29"; // Enter DOB (YYYY-MM-DD)

let birthDate = new Date(dob);

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

console.log("Day:", birthDate.getDate());
console.log("Month:", birthDate.getMonth() + 1);
console.log("Year:", birthDate.getFullYear());
console.log("Weekday:", days[birthDate.getDay()]);


// output:

// Day: 29
// Month: 6
// Year: 2002
// Weekday: Saturday


// Task 12: Netflix Subscription System

let plan = "Premium"; // Change to Mobile, Basic, Standard, or Premium

let benefits =
  plan === "Mobile"
    ? "Watch on 1 mobile device. SD quality."
    : plan === "Basic"
    ? "Watch on 1 supported device. HD quality."
    : plan === "Standard"
    ? "Watch on 2 devices simultaneously. Full HD quality."
    : plan === "Premium"
    ? "Watch on 4 devices simultaneously. Ultra HD (4K) quality."
    : "Invalid Plan";

console.log("Selected Plan:", plan);
console.log("Benefits:", benefits);

// output:

// Selected Plan: Premium
// Benefits: Watch on 4 devices simultaneously. Ultra HD (4K) quality.

// Selected Plan: Mobile
// Benefits: Watch on 1 mobile device. SD quality.

// Selected Plan: Basic
// Benefits: Watch on 1 supported device. HD quality.

// Selected Plan: Standard
// Benefits: Watch on 2 devices simultaneously. Full HD quality.

// Task 13: Hospital Patient Management

const patients = [
  { id: 1, name: "Rahul", condition: "Normal" },
  { id: 2, name: "Anjali", condition: "Critical" },
  { id: 3, name: "Ravi", condition: "Normal" },
  { id: 4, name: "Sneha", condition: "Critical" }
];

// Find critical patients
const criticalPatients = patients.filter(
  patient => patient.condition === "Critical"
);

// Find patient by ID
const patient = patients.find(
  patient => patient.id === 2
);

// Count total patients
const totalPatients = patients.length;

console.log("Critical Patients:", criticalPatients);
console.log("Patient with ID 2:", patient);
console.log("Total Patients:", totalPatients);

// output:

// Critical Patients:
// [
//   { id: 2, name: 'Anjali', condition: 'Critical' },
//   { id: 4, name: 'Sneha', condition: 'Critical' }
// ]

// Patient with ID 2:
// { id: 2, name: 'Anjali', condition: 'Critical' }

// Total Patients:
// 4


// Task 14: Inventory Management System

// Inventory Arrays
const inventory1 = [
  { id: 1, product: "Laptop", price: 50000 },
  { id: 2, product: "Mouse", price: 1000 }
];

const inventory2 = [
  { id: 3, product: "Keyboard", price: 2000 },
  { id: 4, product: "Monitor", price: 15000 }
];

// Merge two inventory arrays
const inventory = [...inventory1, ...inventory2];

console.log("Merged Inventory:");
console.log(inventory);

// Extract product details using destructuring
const { id, product, price } = inventory[0];

console.log("\nProduct Details:");
console.log("ID:", id);
console.log("Product:", product);
console.log("Price: ₹" + price);

// Add new products using spread operator
const updatedInventory = [
  ...inventory,
  { id: 5, product: "Headphones", price: 3000 },
  { id: 6, product: "Webcam", price: 2500 }
];

console.log("\nUpdated Inventory:");
console.log(updatedInventory);

// output:


// Merged Inventory:
// [
//   { id: 1, product: 'Laptop', price: 50000 },
//   { id: 2, product: 'Mouse', price: 1000 },
//   { id: 3, product: 'Keyboard', price: 2000 },
//   { id: 4, product: 'Monitor', price: 15000 }
// ]

// Product Details:
// ID: 1
// Product: Laptop
// Price: ₹50000

// Updated Inventory:
// [
//   { id: 1, product: 'Laptop', price: 50000 },
//   { id: 2, product: 'Mouse', price: 1000 },
//   { id: 3, product: 'Keyboard', price: 2000 },
//   { id: 4, product: 'Monitor', price: 15000 },
//   { id: 5, product: 'Headphones', price: 3000 },
//   { id: 6, product: 'Webcam', price: 2500 }
// ]

// Task 15: WhatsApp Group Management

let groupMembers = ["Rahul", "Anjali", "Ravi"];

// Add members
groupMembers.push("Sneha");      // Add at end
groupMembers.unshift("Harish");  // Add at beginning

console.log("After Adding Members:");
console.log(groupMembers);

// Remove members
groupMembers.pop();    // Remove last member
groupMembers.shift();  // Remove first member

console.log("\nAfter Removing Members:");
console.log(groupMembers);

// Insert member at specific position
groupMembers.splice(1, 0, "Kiran"); // Insert at index 1

console.log("\nAfter Inserting Member:");
console.log(groupMembers);

// Display final group list
console.log("\nFinal Group List:");
groupMembers.forEach((member, index) => {
  console.log(`${index + 1}. ${member}`);
});

// output:

// Task 15: WhatsApp Group Management

// let groupMembers = ["Rahul", "Anjali", "Ravi"];

// // Add members
// groupMembers.push("Sneha");      // Add at end
// groupMembers.unshift("Harish");  // Add at beginning

// console.log("After Adding Members:");
// console.log(groupMembers);

// // Remove members
// groupMembers.pop();    // Remove last member
// groupMembers.shift();  // Remove first member

// console.log("\nAfter Removing Members:");
// console.log(groupMembers);

// // Insert member at specific position
// groupMembers.splice(1, 0, "Kiran"); // Insert at index 1

// console.log("\nAfter Inserting Member:");
// console.log(groupMembers);

// // Display final group list
// console.log("\nFinal Group List:");
// groupMembers.forEach((member, index) => {
//   console.log(`${index + 1}. ${member}`);
// });