class User{
    constructor(username){
        this.username=username;
    }
    logMe(){
        console.log(`My username is ${this.username}`)
    }
    static createID(){
        console.log(`My username is ${this.username} and my ID is ${Math.floor(Math.random()*1000)}`)
    }
}
const shivansh=new User("shivansh");
shivansh.logMe();
// shivansh.createID();

class Teacher extends User{
    constructor(username,email){
        super(username);
        this.email=email;
    }

}

const iphone=new Teacher("iphone","iphone@example.com");
iphone.logMe();
// iphone.createID();