// Creating Map
let browsers = new Map<any, any>();
browsers.set("browser1", "Chrome");
browsers.set("browser2", "Firefox");
browsers.set("browser3", "Edge");
console.log(browsers);

let employee = new Map<any, any>();
employee.set("Name", "Shammi");
employee.set("Role", "Automation Tester");
employee.set("Exp", 10);
console.log(employee);

// get() method - returns value of a key
console.log(browsers.get("browser1")); // Chrome
console.log(employee.get("Role")); // Automation Tester

// has() method - checks whether key exists
console.log(browsers.has("browser1")); // true
console.log(employee.has("Food")); // false

// size property - returns number of entries
console.log(employee.size); // 3

// Update existing value
employee.set("Role", "Lead QA");
console.log(employee.get("Role")); // Lead QA

// delete() method - remove a particular entry
employee.delete("Name");
console.log(employee);

// Another way to create a Map
let food = new Map<string, string>([
    ["food_1", "Butter Chicken"],
    ["food_2", "Tandoori Chicken"],
    ["food_3", "Soft Chicken"]
])
console.log(food);

// loop through map using key and value
for (let [key, value] of food) {
    console.log("Using Key and Value: " + key, value);
}

// loop through map using only key
for (let key of food.keys()) {
    console.log("Using Only Key: " + key);
}

// loop through map using only values
for (let value of food.values()) {
    console.log("Using Only value: " + value);
}

// forEach() loop with map
browsers.forEach((value, key) => {
    console.log("Key: " + key);
    console.log("Value: " + value);
});

// clear() method - remove entries
browsers.clear();
console.log(browsers); // Map(0) {}
console.log(browsers.size); // 0
