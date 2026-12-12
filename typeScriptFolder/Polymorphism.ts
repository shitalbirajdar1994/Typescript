class MethodOverload1 {

    a(): void;
    a(testData: number): void;

    a(testData?: number) {
        console.log("a method")
    }

}

let obj = new MethodOverload1();
obj.a();
obj.a(500);

class MethodOverride1 {
    open() {
        console.log("Opening Browser")
    }
}

class Chrome extends MethodOverride1 {
    open() {
        console.log("Opening Chrome")
    }
}

let abc = new Chrome();
abc.open();