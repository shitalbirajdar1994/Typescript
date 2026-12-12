interface Browser {
    open(): void;
}

class Chrome implements Browser {
    open(): void {
        console.log("Opening Chrome Browser")
    }
}

class Firefox implements Browser {
    open(): void {
        console.log("Opening Firefox Browser")
    }
}

let browser = new Chrome();
browser.open();

let browser2 = new Firefox();
browser2.open();