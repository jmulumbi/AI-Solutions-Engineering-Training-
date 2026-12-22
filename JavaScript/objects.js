/**
 * Objects
 * An object is a collection of properties and a property is an assocation between a name (or key) and value. A property's value can be a function, in which case the property is known as a method 
 */
const value1 = 'value';
const value2 = 21;
const value3 = null;
const obj = {
  property1: value1, // property name may be an identifier
  2: value2, // or a number
  "property n": value3, // or a string
};

const myHonda = {
  color: "red",
  wheels: 4,
  engine: { cylinders: 4, size: 2.2 },
};

//Dot Notation
myHonda.color = "Black"
console.log(myHonda)

//Bracket Notation
myHonda["year"] = 2012
console.log(myHonda)


//Accessing Properties
const myObj = {};
const str = "myString";
const rand = Math.random();
const anotherObj = {};

// Create additional properties on myObj
myObj.type = "Dot syntax for a key named type";
myObj["date created"] = "This key has a space";
myObj[str] = "This key is in variable str";
myObj[rand] = "A random number is the key here";
myObj[anotherObj] = "This key is object anotherObj";
myObj[""] = "This key is an empty string";

console.log(myObj);
// {
//   type: 'Dot syntax for a key named type',
//   'date created': 'This key has a space',
//   myString: 'This key is in variable str',
//   '0.6398914448618778': 'A random number is the key here',
//   '[object Object]': 'This key is object anotherObj',
//   '': 'This key is an empty string'
// }
console.log(myObj.myString); // 'This key is in variable str'

//Using a constructor function 
//1. Define the object type by writing a constructor function. These are ususally assigned with a capital intial letter 
//2. Create an instance of the object with new 
class Person{

constructor(name,age,height){
    this.name = name;
    this.age = age;
    this.height = height 
}

displayName(name){
    return this.name
}

}

const person1 = new Person('Jake',21,175)
console.log(person1)
console.log(person1.name)
console.log(person1.age)
console.log(person1.height)

console.log(person1.displayName())






// // Animal properties and method encapsulation
// const animalProto = {
//   type: "Invertebrates", // Default value of properties
//   displayType() {
//     // Method which will display the type of animal
//     console.log(this.type);
//   },
// };

// // Create a new animal type called `animal`
// const animal = Object.create(animalProto);
// animal.displayType(); // Logs: Invertebrates

// // Create a new animal type called fish
// const fish = Object.create(animalProto);
// fish.type = "Fishes";
// fish.displayType(); // Logs: Fishes


const object = {

}