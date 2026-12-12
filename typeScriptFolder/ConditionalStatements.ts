//if statement
let a = 5; // Global Variable
let b = 5; // Global Variable

if (a == b) {
    console.log("Hello Shammi")
}

// if else statement
let age = 15;

if (age >= 18) {
    console.log("Eligible for voting")
} else {
    console.log("Not Eligible for voting")
}

// if else if ladder statement
let score = 85;

if (score >= 90) {
    console.log("Grade A")
} else if (score >= 80 && score < 90) {
    console.log("Grade B")
} else if (score >= 70 && score < 80) {
    console.log("Grade C")
} else {
    console.log("Grade D")
}

// Nested if statement
let personAge = 25;// Global Variable
let personWeight = 55; // Global Variable

// Outer if statement
if (personAge > 18) {

    // Inner if statement
    if (personWeight > 50) {
        console.log("Eligible")
    } else {
        console.log("Not Eligible")
    }

} else {
    console.log("Age is not greater than 18")
}

// Switch statement
let day = 3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        console.log(dayName);
        break;
    case 2:
        dayName = "Tuesday";
        console.log(dayName);
        break;
    case 3:
        dayName = "Wednesday";
        console.log(dayName);
        break; // Exit the switch
    case 4:
        dayName = "Thursday";
        console.log(dayName);
        break;
    case 5:
        dayName = "Friday";
        console.log(dayName);
        break;
    default:
        dayName = "Weekend";
        console.log(dayName);
}