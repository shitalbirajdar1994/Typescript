let a1 = 1;
console.log(a1); // 1
let a2 = 2;
console.log(a2); // 2
let a3 = 3;
console.log(a3); // 3
let a4 = 4;
console.log(a4); // 4
let a5 = 5;
console.log(a5); // 5

// Array Defining Syntax 1: Using dataType[] - index will start with 0
let x: number[] = [1, 2, 3, 4, 5]; // number[] array of numbers
let y: string[] = ["Shammi", "Peter", "Mummy"]; // string[] means array of strings

// Array Defining Syntax 2: Using Array<dataType>
let a: Array<number> = [6, 7, 8];
let b: Array<string> = ["India", "USA", "UK"];

// length of String
console.log("length of string: " + x.length); // 5

console.log(x[0]); // 1
console.log(x[1]); // 2
console.log(x[2]); // 3
console.log(x[3]); // 4
console.log(x[4]); // 5

console.log(y[0]); // Shammi
console.log(y[1]); // Peter
console.log(y[2]); // Mummy

console.log(a[0]); // 6
console.log(a[1]); // 7
console.log(a[2]); // 8

console.log(b[0]); // India
console.log(b[1]); // USA
console.log(b[2]); // UK

// Define an array so any value can be stored
let data: any[] = [1, "Shammi", true, 2.5, 'g'];
console.log(data[0]); // 1
console.log(data[1]); // Shammi
console.log(data[2]); // true
console.log(data[3]); // 2.5
console.log(data[4]); // g
data[0] = 10; // Reassigning value
console.log(data[0]); // 10

// Increase and decrease array size at last
data.push(6); // add value at the end
console.log(data[5]); // 6
data.pop(); // Remove value from the end
console.log(data[5]); // Undefined because 5th index is not available
data.unshift("Ravi"); // add value at the beginning
console.log(data); // [ 'Ravi', 10, 'Shammi', true, 2.5, 'g' ]
data.shift(); // Remove value from the beginning
console.log(data); // [ 10, 'Shammi', true, 2.5, 'g' ]

// includes and indexof
let fruits: string[] = ["Apple", "Mango", "Banana"];
console.log(fruits.includes("Mango")); // true
console.log(fruits.indexOf("Banana")); // 2