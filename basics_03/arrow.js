const user={
    username:"shivansh",
    price:999,
    welcomeMessage: function(){
        console.log(`${this.username} ,welcome to website`);  //use this keyword to use variables in current context
        console.log(this);
        
    }
}

user.welcomeMessage()
user.username="shiva"
user.welcomeMessage()

//wont work gives undefined
// function one(){
//     let username="shivansh"
//     console.log(this.username);
    
// }

//same response
// const one =function (){
//     let username="shivansh"
//     console.log(this.username);
    
// }


// basic arrow function syntax () => {}

const addtwo=(num1,num2) => {
    return num1+num2
}
console.log(addtwo(5,6));

//implicit return
const addthree=(num1,num2) => (num1+num2)

console.log(addthree(5,4));


const func=(num1,num2) => (num1+num2)
