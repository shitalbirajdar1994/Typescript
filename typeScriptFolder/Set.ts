// Create a set
let input = new Set<any>();
input.add("Shammi");
input.add("Radha");
input.add(35);
input.add("Shammi"); // It will not allowed, as it is duplicate
console.log(input); // Set(3) { 'Shammi', 'Radha', 35 }

// Another fashion to create a set
let browsers = new Set<any>(["Chrome", "Firefox", "Edge", "Edge"]);
console.log(browsers); // Duplicates are not allowed

// has() function - always return boolean
console.log(browsers.has("Chrome")); // true
console.log(browsers.has("Safari")); // false

// delete() function - removes a particular value
browsers.delete("Firefox");
console.log(browsers); // Set(2) { 'Chrome', 'Edge' }

// size property - returns the number of elements
console.log(browsers.size); // 2

// for each loop using set
let browsers2 = new Set<any>(["Chrome", "Firefox", "Edge", "Edge"]);
for(let chicken of browsers2){
    console.log(chicken);
}

// clear() method - removes everything
browsers2.clear();
console.log(browsers2); // Set(0) {} - It will not print anything
console.log(browsers2.size); // 0
