class EmployeeClass {
    name = "Shammi"; // It is class properties
    role = "Automation Tester" // It is class properties

    aMethod() {
        console.log(this.name); // this keyword is used to refer to the current object's property
        console.log(this.role); // this keyword is used to refer to the current object's property
        let city = "Bangalore"; // Local Variable
        console.log(city); // Bangalore
    }
}

let emp1 = new EmployeeClass(); // Object creation syntax for Employee class
emp1.aMethod();

// Employee is the class name