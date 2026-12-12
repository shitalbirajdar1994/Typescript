// Arithmetic Operator
let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33

// Unary Operator - It is possible to increase/decrease by 1 only using Unary Operator
let c = 0;
console.log(c++); // 0, 1
console.log(c); // 1
console.log(++c) // 2, 2
console.log(c--) // 2, 1
console.log(c) // 1
console.log(c++ + c--) // 1, 2, 2, 1

// Assignment Operator
let x = 10; // Global Variable
console.log(x += 5); // 15
console.log(x -= 5); // 10
console.log(x *= 5); // 50
console.log(x /= 5); // 10

// Comparison Operators
let y = 5;
let z = 10;
console.log(y == z); // false
console.log(y != z); // true
console.log(y > z); // false
console.log(y < z); // true
console.log(y >= z); // false
console.log(y <= z); // true

//Logical Operator - && / ||
console.log(3 < 12 && 5 < 10); // True - Both condition checked
console.log(3 < 12 || 5 < 10); // True - At least one condition should be true to return true

