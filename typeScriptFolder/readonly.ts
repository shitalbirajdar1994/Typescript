class ReadOnly{
    empName = "Shammi";
    readonly company = "XYZ Company";
}

let r1 = new ReadOnly();
r1.empName = "Peter";
console.log(r1.empName); // Peter
console.log(r1.company) // XYZ Company
//r1.company = "ABC Company"; // Error - Cannot assign to 'company' because it is a read-only property.ts