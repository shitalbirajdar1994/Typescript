// 1st way - No Parameter with void return type
function aMethod() {
    console.log("Hello aMethod")
}

aMethod(); // calling aMethod

// 2nd way - String parameter with void return type
function bMethod(name: string) {
    console.log("Hello " + name);
}

bMethod("Shammi"); // calling bMethod

// 3rd way - any parameter with void return type
function cMethod(param: any) {
    console.log("Hello " + param);
}

cMethod("USA"); // calling cMethod

// 4th way - String parameter with string return type
function dMethod(roll: number): string {
    console.log(roll);
    return "Shammi";
}

dMethod(10); // calling dMethod

// Calling function using reference variable - a, b, d are variables storing the return value to those functions
let a = aMethod(); // Hello aMethod
let b = bMethod("Chicken"); // Hello Chicken
let d = dMethod(5); // 5
console.log(a); // undefined because no return type for aMethod
console.log(b); // undefined because no return type for bMethod
console.log(d); // Shammi because return type is string as "Shammi"

// Function Expression - Function stored in a variable
//1st way - unnamed function expression
let add = function (a: number, b: number): number {
    return a + b;
}

console.log(add(3, 4)); // 7

// 2nd Way - named function expression
let substract = function sub(a: number, b: number): number {
    return a - b;
}

console.log(substract(10, 5)); // 5

// Arrow function syntax: (params)=>expression
let multiply = (a: number, b: number): number => {
    return a * b;
}

console.log(multiply(5, 6)); // 30

// shorter syntax :
let shortSyntax = (a: number, b: number): number => a * b;
console.log(shortSyntax(10, 6)); // 60

// Single Parameter
let square = (a: number): number => a * a;
console.log(square(30)); // 900

// No parameters
let getTime = (): string => new Date().toISOString();
console.log(getTime());

// With Array methods
const numbers: number[] = [1, 2, 3, 4, 5];
const events = numbers.filter(n => n % 2 === 0);
console.log(events); // [2, 4]
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]



