let myDate=new Date()
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toLocaleString());

let myCreatedDate=new Date(2023,0,23)
console.log(myCreatedDate.toDateString());
let myCreatedDate2=new Date(2023,0,23,5,4)
console.log(myCreatedDate2.toLocaleString());
let myCreatedDate3=new Date("2024-02-16")
console.log(myCreatedDate3.toLocaleString());

let myTimeStamp = Date.now()
console.log(myTimeStamp); //in milliseconds
console.log(Math.floor(myTimeStamp/1000)); //in seconds

console.log(myCreatedDate.getTime());

let newDate=new Date()
console.log(newDate.getMonth()+1); //months start from 0
console.log(newDate.getDay());
console.log(newDate.getHours());

newDate.toLocaleString('default',{
    weekday: "long"
})
