class EmployeeConstructor {
    name: string;
    role: string;
    age: number;

    constructor(a: string, b: string, c: number) {
        this.name = a;
        this.role = b;
        this.age = c;
    }

}
let emp1 = new EmployeeConstructor("Shammi", "Lead", 25); // Object creation syntax for Employee class
let emp2 = new EmployeeConstructor("Amit", "Developer", 30); // Object creation syntax for Employee class

console.log(emp1); // EmployeeConstructor { name: 'Shammi', role: 'Lead', age: 25 }
console.log(emp1.name); // Shammi
console.log(emp2.age); // 30