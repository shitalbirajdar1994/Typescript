//Type Inference
let userName = "Shammi";
console.log(userName);// Shammi
let count = 0;
count = 1;
console.log(count); // 1
let number = 1.5;
console.log(number); // 1.5
console.log(3 > 12); // false
const p = 3.14;
// p = 3; can not reassign the value
console.log(p); // 3.14

// Type Annotations
let roll: number = 1;
console.log(roll); // 1
roll = 2;
console.log(roll); // 2
//roll = "Shammi"; // not an ideal way
console.log(roll); // Shammi
let n: string = "JHA";
console.log(n); // JHA