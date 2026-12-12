// create an object with object literal syntax
const person: {
    name: string;
    age: number;
    isStudent: boolean;
} = {
    name: "Shammi",
    age: 60,
    isStudent: true
}

// Accessing properties
console.log(person.name); // Shammi (dot notation)
console.log(person["age"]); // 60 (bracket notation)

// Modifying properties
person.age = 25;
console.log(person.age); // 25

// Shorthand property syntax
const name = "Rahul";
const age = 30;
const user = { name, age };
console.log(user); // { name: 'Rahul', age: 30 }

// computed property names
const key = "email";
const employee = {
    name: "Anjali",
    [key]: "anjali@example.com"
}

console.log(employee);

//=========================================================================

// Nested Objects
const company: {
    name: string;
    address: {
        street: string;
        city: string;
        zipcode: string
    }
    employee_id: number
} = {
    name: "TEST COMPANY",
    address: {
        street: "Test Street",
        city: "Test City",
        zipcode: "123456"
    },
    employee_id: 5
}

// Access Nested Properties
console.log(company.name); // TEST COMPANY
console.log(company.address.city); // Test City - using dot notation
console.log(company["address"]["city"]); // Test City - using bracket notation
