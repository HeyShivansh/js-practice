//singleton         constructor se bnega toh singleton bnega literal wale se nhi

//object literals
const mySym=Symbol("key1")

const JsUser={
    name: "shivansh",
    "full name":"Shivash Choudhary",
    [mySym]:"mykey1",        //how to use symbol as key
    age:20,
    location:'manipal',
    email:"abc@gmail.com",
    isLoggedIn: false,
}

console.log(JsUser.email);
console.log(JsUser['full name']);
console.log(JsUser[mySym]);

JsUser.age=22
//Object.freeze(JsUser)   //no changes after this
JsUser.age=23
console.log(JsUser.age);


JsUser.greeting= function(){
    console.log("Hello there");
    
}
JsUser.greetingTwo= function(){
    console.log(`Hello JS User, ${this.name}`);
    
}
console.log(JsUser.greeting);   
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());