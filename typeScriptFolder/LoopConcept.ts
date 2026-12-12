
// for loop - it is used when iterations are fixed
for (let i = 0; i < 4; i++) {
    console.log(i)
}

console.log("===============================");

// Reverse Loop
for (let i = 5; i >= 1; i--) {
    console.log(i)
}

console.log("===============================");

// Loop through array with index
let name: string[] = ["Shammi", "Peter", "Alex"];
for (let i = 0; i < name.length; i++) {
    console.log(name[i]);
}

console.log("===============================");

// while loop - It is used when condition is checked before each iteration
let count = 0; // Global Variable
while (count < 5) {
    console.log(count);
    count++;
}

console.log("===============================");

// do-while loop - It will execute at least once, then checks codition
let d = 1; // Global Variable
do {
    // This block always run at least once
    console.log(d);
    d++;
} while (d < 1);


