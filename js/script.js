// ------------------------------------------
// Part 1: Variable Declarations and Conditionals
// ------------------------------------------

let userName = "";
let isLoggedIn = false;

if (!isLoggedIn) {
  document.getElementById("status").innerText = "You are not logged in.";
} else {
  document.getElementById("status").innerText = `Welcome back, ${userName}!`;
}

// ------------------------------------------
// Part 2: Custom Functions
// ------------------------------------------

/**
 * Function to greet the user with their inputted name
 */
function greetUser(name) {
  if (name.trim() === "") {
    alert("Please enter a valid name.");
    return;
  }
  userName = name;
  isLoggedIn = true;
  document.getElementById("status").innerText = `Hello, ${userName}! You are now logged in.`;
}

/**
 * Function to generate and display numbers from 1 to n in the list
 */
function generateNumberList(n) {
  const list = document.getElementById("numberList");
  list.innerHTML = ""; // Clear list
  for (let i = 1; i <= n; i++) {
    const li = document.createElement("li");
    li.textContent = `Number ${i}`;
    list.appendChild(li);
  }
}

// ------------------------------------------
// Part 3: Loop Examples
// ------------------------------------------

// Example 1: For loop - count from 1 to 5 in console
for (let i = 1; i <= 5; i++) {
  console.log("For Loop Count:", i);
}

// Example 2: While loop - count down from 5
let count = 5;
while (count > 0) {
  console.log("While Loop Countdown:", count);
  count--;
}

// ------------------------------------------
// Part 4: DOM Interactions
// ------------------------------------------

// DOM Interaction 1: Add event listener to button
document.getElementById("greetBtn").addEventListener("click", function () {
  const inputName = document.getElementById("nameInput").value;
  greetUser(inputName);
  generateNumberList(5); // Also show number list
});

// DOM Interaction 2: Update text content in #status (done in greetUser)
// DOM Interaction 3: Dynamically adding <li> elements to <ul> (done in generateNumberList)

