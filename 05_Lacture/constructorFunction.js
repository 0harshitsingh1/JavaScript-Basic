function tea(name){
    this.name = name;
}

let mytea = new tea("Lemon tea")
console.log(mytea);


function Car(make , model){
    this.make = make;
    this.model = model;
}

let myCar = new Car("Toyota" , "Camry")
console.log(myCar);

let myNewCar = new Car("Tata" , "Safari")
console.log(myNewCar);


function Drink(name){
    if(!new.target){
        throw new Error("Drink must be called with new keyword");
    }
    this.name = name
}

let Mtea = new Drink("Milk chai");
// let coffee = Drink("Black coffee");

function Vehicle (type){
    this.type = type;
}

Array.prototype.speak = function () {
    return `${this.type} makes a sound`
}

Array.prototype.harshit = function () {
    return `Custom method ${this}`;
}

let myarray = [1,2,3];
console.log(myarray.harshit());


let myNewarray = [1,2,3,4,5,6];
console.log(myNewarray.harshit());

class Vehicle {
    constructor(make , model){
        this.make = make;
        this.model = model;
    }

    start(){
        return `${this.model} is a car from ${this.make}`;
    }
}

class Car extends Vehicle {
    drive(){
        reuturn `${this.make}: This is an inheritance example`;
    }
}

let myNCar = new Vehicle();