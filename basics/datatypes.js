"use strict"; //treat all JS code as newer version
//alert(3+3) we are using nodejs not browser 

let name="shivansh"
let age=21
let isloggedIn= false
// number => 2 to power 53
// bigInt
// string
// boolean true/false
// null => standalone value (object)
// undefined means no value defined and null is representation of empty value
// symbol => unique


//object

console.log(typeof null); //returns object


const fruits=["apple","banana","orange"]
let myObj={
    name:"shivansh",
    age: 21
}
const myfunction = function(){
    console.log("hello hello");
    
}


// ************* Stack and Heap *************

// Stack (primitive)  Heap (Non-primitive)

// stack copies to data for another var
//Heap points to the same data original values changed
