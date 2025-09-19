// const h2 = document.querySelector("h2");
// console.dir(h2.innerText)

// h2.innerText = h2.innerText + " from Apna Collage student!"

// let divs = document.querySelectorAll(".box");
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";

// let idx = 0;
// for(div of divs){
//     div.innerText = `new unique value ${idx}`
//     idx++
// }

// divs.forEach((div, i) => {
//   div.innerText = `new unique value ${i + 1}`;
// });

/*
Create a new button element. Give it a text "click me",background color of red & text color of white.
Insert the button as the first element inside the body tag.
*/
let newbtm = document.createElement("button")
newbtm.innerText = "Click me"
newbtm.style.color = "white";
newbtm.style.backgroundColor = "red";


let add = document.querySelector("body").prepend(newbtm);
