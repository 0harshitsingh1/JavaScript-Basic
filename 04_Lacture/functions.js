/*1. Write a function named 'makeTea' that takes one
"typeofTea', and returns a string like
"Making green tea"' when called with '"green tea"' Store 
the result in a variable named `teaOrder`
*/

function makeTea(typeofTea){
    return `Making ${typeofTea}`;
}
let tea = makeTea("Milk tea");
// console.log(tea);

/*
2. Create a function named 'orderTea' that takes one 
parameter, 'teaType'. Inside this function, create
another function named 'confirmorder' that returns 
a message like '"Order confirmed for chai"' Call '
confirmorder' from within 'orderTea' and return the 
result.
*/

function orderTea (teaType) {
    function confirmorder() {
        return `Order confirmed ${teaType}`;
    }
    return confirmorder()
}

let orderConfirmation = orderTea("Masala chai");
// console.log(orderConfirmation);

/*
3. Write an arrow function named 'calculateTotal' that 
takes two parameters: 'price' and 'quantity'. The function 
should return the total cost by multiplying the 'price' and 'quantity'
Store the result in a variable named 'totalCost'
*/

const calculateTotal = (price , quantity) => price * quantity;

let totalCost = calculateTotal(499, 100);

console.log(totalCost); 
