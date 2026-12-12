// String basics
let firstName: string = "Shammi";
let city: string = "Mumbai";
console.log(firstName); // Shammi
console.log(city); // Mumbai

// String Indexing
console.log(firstName[0]); // S
console.log(firstName[1]); // h
console.log(firstName[2]); // a

// String length method
console.log(firstName.length); // 6

// Different String methods
let message: string = "Hello TypeScript";
console.log(message.toUpperCase()); // HELLO TYPESCRIPT
console.log(message.toLowerCase()); // hello typescript
console.log(message.includes("Hello")); // true
console.log(message.startsWith("Hello")); // true
console.log(message.endsWith("TypeScript")); // true
console.log(message.substring(0, 5)); // Hello
console.log(message.replace("Hello", "Hi")); // Hi
console.log(message.indexOf("TypeScript")); // 6 because, SubString starts with 6th index
console.log(message.charAt(1)); // e

// trim() function - It removes spaces only from the beginning and end of a string. It does not remove spaces in the middle
let username: string = "Shammi   j";
console.log(username); // Shammi   j
console.log(username.trim()); // Shammi   j - removes space from both side
console.log(username.trimStart()); // removes spaces from start only
console.log(username.trimEnd()); // removes spaces from end only

// split function()
let technologies: string = "Java,TypeScript,Playwright,Selenium";
let result = technologies.split(",")
console.log(result); // split() converts a string into an array

// String concatenation
let fullName = firstName + " " + city;
console.log(fullName); // Shammi Mumbai
//Modern Approach
let a: string = "Shammi";
let b: number = 35;
console.log(`My name is ${a} and my age is ${b}`); // ` is called Backticks | ${} inserts a variable/value inside the string


