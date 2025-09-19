/* first way of printing anything in JS. 	Prints the message with 
a newline (\n) at the end automatically. That’s why each 
console.log() call starts on a new line. */
console.log("Hello");
console.log("JS");

/* Second way : This is the other way of printing anything in JS but 
it prints without adding a newline (raw output).You have to manually 
add \n if you want a new line. */
process.stdout.write("Hello");
process.stdout.write("JS");

// third way : It prints the value as table format.
console.table({city: "Arrah"});

/* So like the there are various methods to print the 
anythings in the JS. */
