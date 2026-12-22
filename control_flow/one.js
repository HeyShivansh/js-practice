//if
const isUserLoggedIn=true
if(isUserLoggedIn){
    console.log("User is logged in");
    
}
//< > <= >= == != 
// === checks data types of the var too
// !==
if(2=="2"){
    console.log("executed");
}
if(2==="2"){
    console.log("executed again");   
}


const temp=41
if(temp < 50){
    console.log("temp less than 50");
}
else{
    console.log("temp greateer than 50");
}

//short hand notation
const balance =1000
if (balance<500) console.log("less than 500");
else if(balance<750) console.log("less than 750");
else console.log("balance enough");


const UserLoggedIn=true
const debitCard=true
const loggedInFromGoogle=false
const LoggedInFromEmail=true

if(UserLoggedIn && debitCard ){
    console.log("Allow to buy course");
}
if(loggedInFromGoogle || LoggedInFromEmail){
    console.log("user logged in");
}


//SWITCH CASE SYNTAX
// switch(key){
//     case value:
//         break;
    

//     default:
//         break;
// }

const month=3
switch(month){
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("Feb");
        break;
    case 3:
        console.log("March");
         break;
    case 4:
        console.log("January");
         break;
    default:
        console.log("default");
         break;
}


//Nullish Coalescing Operator (??) : null and undefined

let val1;
val1=5 ?? 10
console.log(val1);
let val2
val2=null ?? 10
console.log(val2);
let val3
val3=undefined ?? 143
console.log(val3);



// terniary operator        condition ? true : false
const price=100
price <=80 ? console.log("less than 80") : console.log("more than 80");

