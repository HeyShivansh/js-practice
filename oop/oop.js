const user={
    username:"John",
    loginCount:7,
    signedIn:true,
    getUserDetails:function(){
        console.log("Got user details from database");
        console.log(`Username: ${this.username}`);
        console.log(`Login Count: ${this.loginCount}`);
        console.log(`Signed In: ${this.signedIn}`)
    }
}

console.log(user.getUserDetails())

const date=new Date();

function User(username, loginCount, signedIn) {
    this.username = username;
    this.loginCount = loginCount;
    this.signedIn = signedIn;

    this.greeting=function(){
        console.log(`Hello ${this.username}`);
    }

    return this;
}

const user1 = new User("jack", 3, true);
const user2 = new User("jill", 5, false);
console.log(user1.constructor);
console.log(user1);
console.log(user2);