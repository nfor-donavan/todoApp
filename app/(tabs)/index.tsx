// Exercise 1.1 Solution
// const myName = "Your Name"; // Replace "Your Name" with your actual name
// let myAge = 25; // Replace 25 with your actual age
// const likesPizza = true; // Set to true or false based on your preference

// console.log(myName);
// console.log(myAge);
// console.log(likesPizza);

```javascript
// Exercise 2.1 Solution
const todoText = "Complete JavaScript exercises";
const minutesRequired = 30;
const isUrgent = true;

console.log(typeof todoText);     // "string"
console.log(typeof minutesRequired); // "number"
console.log(typeof isUrgent);     // "boolean"
``````javascript// Exercise 3.1 Solution
// Add 15 + 25
const additionResult = 15 + 25;
console.log(additionResult);

// Check if 30 is greater than 20
const comparisonResult = 30 > 20;
console.log(comparisonResult);

// Check if "hello" equals "hello"
const stringComparison = "hello" === "hello";
console.log(stringComparison);

// Calculate how many seconds are in 5 minutes
const secondsInFiveMinutes = 5 * 60;
console.log(secondsInFiveMinutes);``````javascript
// Exercise 4.1 Solution
function checkTimerStatus(minutes) {
    if (minutes === 0) {
        console.log("Timer finished!");
    } else if (minutes < 5) {
        console.log("Almost done!");
    } else {
        console.log("Timer running normally");
    }
}

// Test with different minute values
checkTimerStatus(0);    // "Timer finished!"
checkTimerStatus(3);    // "Almost done!"
checkTimerStatus(10);   // "Timer running normally"
checkTimerStatus(4.5);  // "Almost done!"
checkTimerStatus(7);    // "Timer running normally"
``````javascript
// Exercise 5.1 Solution
function showAppName() {
    console.log("My First App");
}

function calculateSeconds(minutes) {
    return minutes * 60;
}

function checkTodoLength(text) {
    return text.length > 10;
}

// Test each function
showAppName(); // "My First App"

console.log(calculateSeconds(5)); // 300
console.log(calculateSeconds(2.5)); // 150
console.log(calculateSeconds(0)); // 0

console.log(checkTodoLength("short")); // false
console.log(checkTodoLength("very long todo item")); // true
console.log(checkTodoLength("exactly10ch")); // false (10 characters)
console.log(checkTodoLength("more than 10")); // true
```;

// Exercise 6.1 Solution
// let dailyTasks = []; // Start with empty array

// // Add 4 tasks
// dailyTasks.push("Wake up");
// dailyTasks.push("Eat breakfast");
// dailyTasks.push("Study code");
// dailyTasks.push("Exercise");

// // Show each task with its number using a loop
// for (let i = 0; i < dailyTasks.length; i++) {
//     console.log(`${i + 1}. ${dailyTasks[i]}`);
// }

// // Show total number of tasks
// console.log(`Total tasks: ${dailyTasks.length}`);

// Exercise 6.2 Solution
// let timers = []; // Array to store timer durations

// function addTimer(minutes) {
//     timers.push(minutes);
//     console.log(`Added timer: ${minutes} minutes`);
// }

// function showAllTimers() {
//     console.log("All timer durations:");
//     for (let i = 0; i < timers.length; i++) {
//         console.log(`${i + 1}. ${timers[i]} minutes`);
//     }
// }

// function getTimerCount() {
//     return timers.length;
// }

// // Test the functions
// addTimer(5);    // Added timer: 5 minutes
// addTimer(10);   // Added timer: 10 minutes
// addTimer(2);    // Added timer: 2 minutes

// showAllTimers(); // Shows all 3 timers with their durations

// console.log(`Total timers: ${getTimerCount()}`); // Total timers: 3

// Exercise 7.1 Solution
// Create student object
// const student = {
//     name: "John Doe",
//     age: 16,
//     grade: 10,
//     favoriteSubject: "Math"
// };

// Function to display all student information
// function showStudent(student) {
//     console.log(`Name: ${student.name}`);
//     console.log(`Age: ${student.age}`);
//     console.log(`Grade: ${student.grade}`);
//     console.log(`Favorite Subject: ${student.favoriteSubject}`);
// }

// Function to increase grade by 1
// function promoteStudent(student) {
//     student.grade += 1;
//     console.log(`${student.name} promoted to grade ${student.grade}`);
// }

// Test the functions
// showStudent(student);
// promoteStudent(student);
// showStudent(student); // Should show updated grade

// Exercise 7.2 Solution
// Build a simple app object
// const app = {
//     name: "My Application",
//     version: "1.0.0",
//     isRunning: false,
//     userCount: 0
// };

// Function to start the app
// function startApp() {
//     app.isRunning = true;
//     console.log(`${app.name} has started`);
// }

// Function to stop the app
// function stopApp() {
//     app.isRunning = false;
//     console.log(`${app.name} has stopped`);
// }

// Function to add a user
// function addUser() {
//     app.userCount += 1;
//     console.log(`User added. Total users: ${app.userCount}`);
// }

// Test all functions
// console.log("Initial app status:", app);
// startApp();
// console.log("After starting:", app);
// addUser();
// addUser();
// console.log("After adding users:", app);
// stopApp();
// console.log("Final app status:", app);
