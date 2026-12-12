
class Static1 {
    company = "XYZ Company"; // Class Properties
    static empName = "Shammi"; // static class properties

    // static method
    static add() {
        let a = 5;
        let b = 6;
        let c = a + b;
        console.log(c); // 11
    }
}

let s1 = new Static1();
console.log(s1.company); // XYZ Company
console.log(Static1.empName); // Shammi - Static Variable Calling using class name
Static1.add(); // 11 - Static method calling using class name