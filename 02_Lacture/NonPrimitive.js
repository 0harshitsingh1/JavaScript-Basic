// object

// Define an object 'username' with three properties
const username = {
    firstname: "Harsit",      // Property: first name of the user
    isLoggedIn: true,          // Property: login status of the user
};

username.firstname = "Harshit"; // So we can also change the value of var inside the const object
username.lastname = "Singh" // adding a new var in username
console.log(username.firstname);    // Output: Harshit
console.log(username.lastname);     // Output: Singh
console.log(username.isLoggedIn);   // Output: true
console.log(username);              // Output: { firstname: "Harshit", lastname: "Singh", isLoggedIn: true }
console.log(typeof username)        // Output: object



