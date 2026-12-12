import data from "./TestJSON.json";

console.log(data);
console.log(data.username); // admin
console.log(data.user.username); // admin2
console.log(data.user.password); // admin1234
console.log(data.browsers); // [ 'Chrome', 'Firefox', 'Edge' ]
console.log(data.browsers[2]); // Edge

// Using loop for array
for(let testBrowser of data.browsers){
    console.log(testBrowser);
}