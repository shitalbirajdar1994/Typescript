// Scope of Variables - Local and Global Variables
let company = "abc"; // Global Variable

// company variable is called inside method body - Limited/local scope of variable
function employee() {
    let username = "Shammi"; // Local Variable
    console.log(username) // Shammi
    console.log(company); // abc
}

// company variable is outside method body - Global Scope of Variable
console.log(company); // abc
//console.log(username); - we can not use local variable globally, for that one we need to call method associated with that variable
employee();