const marvel_heroes=["thor","ironman","spiderman"]
const dc=["superman","batman","flash"]
marvel_heroes.push(dc)      // adds dc as an single element array
console.log(marvel_heroes); 


//concatenation returns a new array consisting of all elements of both arrays

const marvel_heroes2=["thor","ironman","spiderman"]
const all_heroes=marvel_heroes2.concat(dc)
console.log(all_heroes);     

//similar to concat
const all_new_heroes=[...marvel_heroes2,...dc]
console.log(all_new_heroes);

//flattening
const newArr=[1,2,3,[12,34,234],23,56,4,[1,546]]
const flat_newArr=newArr.flat(Infinity)
console.log(flat_newArr);

console.log(Array.from("Shivansh"));
console.log(Array.from({name:"shivansh"})); //returns empty array need to specify if need to use keys are values to generate arr


let a=100
let b=200
let c=300
console.log(Array.of(a,b,c));
