type UserName = string; // string is existing TypeScript Type, type keyword used to create the alias

let user: UserName = "Shammi"; // UserName is custom type name

console.log(user); // Shammi 

type Employee = {
    name: string;
    role: string;
}

let emp: Employee = {
    name: "Shammi",
    role: "Automation Tester"
};
console.log(emp.name); // Shammi
console.log(emp.role); // Automation Tester