// Destructuring - Very Important
// Object Destructuring
let employee = {
    name: "Shammi",
    role: "Automation Tester",
    city: "Bangalore"
};

console.log(employee.name); // Shammi
console.log(employee.role); // Automation Tester
console.log(employee.city); // Bangalore

let { name, role, city } = employee; // Object Destructuring
console.log(name); // Shammi
console.log(role); // Automation Tester
console.log(city); // Bangalore

// Array Destructuring
let browsers = ["Chrome", "Firefox", "Edge"];
let [browser1, browser2, browser3] = browsers; // Array Destructuring
console.log(browser1); // Chrome
console.log(browser2); // Firefox
console.log(browser3); // Edge

// Note: Object Destructuring noramlly uses property names but Array destructuring works by position

console.log("======================================================")

// Spread Operator with array
// 1st way
let browsersB = ["Chrome", "Firefox"];
let allBrowsers = [...browsersB, "Edge", "Safari"]; // ...browsersB used for Spread Operator Concept
console.log(allBrowsers); // [ 'Chrome', 'Firefox', 'Edge', 'Safari' ]

// 2nd way - Combining arrays in Spread Operator
let group1 = ["Apple", "Banana"];
let group2 = ["Mango", "Grapes"];
let allFruits = [...group1, ...group2];
console.log(allFruits);

// 3rd Way - Spread with Objects
let user = {
    username: "admin",
    password: "admin123"
};

let updatedUser = {
    ...user,
    browser: "Chrome"
};
console.log(updatedUser);

console.log("======================================================")

// Optional Chaining (?.)
let employee2 = {
    name: "Shammi",
    address: {
        city: "Pune"
    }
};
console.log(employee2.address.city); // Pune
console.log(employee2?.address?.city); // Pune - Optional Chaining

console.log("======================================================")

// Nullish Coalescing (??)
let browserName: string | undefined;
console.log(browserName); // undefined
let selectedBrowser = browserName ?? "Chrome"; // Nullish Coalescing
console.log(selectedBrowser); // Chrome

console.log("======================================================")