function sayMyName(){
    console.log("S");
    console.log("H");
    console.log("I");
    console.log("V");
    console.log("A");
}
sayMyName()

// function addTwoNumbers(num1,num2){
//     console.log(num1+num2);
// }

// const result=addTwoNumbers(3,4)
// console.log(result);

function addTwoNumbers(num1,num2){
    return num1+num2;
}
const result=addTwoNumbers(4,5)
console.log(result);


function loginUserMessage(username="sam"){
    if(!username){
        console.log("please enter username");
        return
    }
    return `${username} just logged in`
}

console.log(loginUserMessage("shivansh"));
console.log(loginUserMessage());

function calculateCartPrice(...num1){           //... is rest operator
    return num1
}
console.log(calculateCartPrice(200,300,400));


const user={
    username:"shiva",
    price:149
}

function handleobject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}

handleobject(user)