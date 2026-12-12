class EmployeeClass {
    name = "Shammi"; // public access modifiers
    public role = "Automation Tester"; // public access modifier
    private city = "Pune"; // private access modifier
    protected company = "Google"; // protected access modifier

    aMethod() {
        console.log(this.name); // Shammi
        console.log(this.role); // Automation Tester
        console.log(this.city); // Pune
        console.log(this.company); // Google
    }

    private bMethod() {
        console.log(this.name); // Shammi
        console.log(this.role); // Automation Tester
        console.log(this.city); // Pune
    }
}

let emp1 = new EmployeeClass(); // Object creation syntax for Employee class
emp1.aMethod();
//emp1.bMethod(); // Error - Property 'bMethod' is private and only accessible within class 'EmployeeClass'.ts