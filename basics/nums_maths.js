 const score=400    //number
 const balance=new Number(100)          //object of number types
 console.log(score);
 
 console.log(balance);
 console.log(balance.toString().length);
 console.log(balance.toFixed(2));
 const othernum=23.435345
 console.log(othernum.toPrecision(4));
 const hundreds=10000000
 console.log(hundreds.toLocaleString());
 
 // *************** MATHS **************************

console.log(Math);
console.log(Math.abs(-4));  //neg to pos
console.log(Math.round(4.533)); //rounds off
console.log(Math.ceil(4.3));    //higher round value
console.log(Math.floor(4.3)); //lower round value

console.log(Math.random());  //always between 0 and 1
console.log(Math.random()*10);

const min=10
const max=20
console.log(Math.floor(Math.random()*(max-min+1)) + min);  //add 1 to avoid zero case add min to make sure u get the min values



