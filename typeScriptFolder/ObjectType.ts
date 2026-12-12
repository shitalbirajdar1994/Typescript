// Basic Object Type Annotations - Using variable properties
let a: { empname: string; age: number } = {
    empname: "Peter",
    age: 35
}

// Accessing Variable Properties
console.log(a.empname); // Peter
console.log(a.age); // 35
a.empname = "Shammi"; // Reassigning empname value
a.age = 20; // Reassigning age value
console.log(a.empname); // Shammi
console.log(a.age); // 20

// Variable Optional Properties
let b: { empname: string; age?: number } = {
    empname: "Rahul",
    age: 50 // age is optional parameter
}

console.log(b.empname) // Rahul
console.log(b.age) // 50
