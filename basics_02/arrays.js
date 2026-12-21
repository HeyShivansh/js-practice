//resizable and can have multiple data types in one array
const arr=[0,12,3,4,5]
const arr2=new Array(1,23,34,32)
//access using indices

//Array methods
 arr.push(34)
 console.log(arr);
 arr.push(1)
 console.log(arr);
 arr.pop()
 console.log(arr);

 arr.unshift(4)
 console.log(arr);
 arr.shift();
 console.log(arr);
 
 console.log(arr.includes(5));
 console.log(arr.indexOf(435));

 const newArr=arr.join()
console.log(arr);
console.log(newArr);
console.log(typeof newArr);


//slice splice
console.log("A ",arr);
const myn1=arr.slice(1,3)   //doesnt manipulate the original array and excludes last index
console.log(myn1);
console.log("B ",arr);

const myn2=arr.splice(1,3)  //manipulates the original array and includes last index
console.log("C ",arr);
console.log(myn2);




 
 
 