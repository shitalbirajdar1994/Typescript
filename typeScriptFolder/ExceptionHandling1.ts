// Exception Handling - try, catch, finally, throw
// 1st way - try catch block
try {
    throw new Error("Something went wrong")
} catch (error) {
    console.log("Exception Handled - 1")
}

// 2nd Way - Handling Arithmetic Exception
function divide(a: number, b: number) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
try {
    let result = divide(10, 0);
    console.log(result);
} catch (error) {
    console.log("Exception Handled - 2")
}

// 3rd way - try catch finally block - Exception Handled
try {
    throw new Error("Something went wrong - try finally")
} catch(error){
console.log("Exception Handled - 3")
}
    finally {
    console.log("finally will execute always - Exception Handled")
}

// 4th way - try finally block - Exception is not handled
try {
    throw new Error("Something went wrong - try finally")
} finally {
    console.log("finally will execute always - Exception not handled")
}