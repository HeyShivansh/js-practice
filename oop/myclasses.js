class User{
    constructor(name, email, password){
        this.name=name;
        this.email=email;
        this.password=password;
    }
    encryptPassword(){
        return `${this.password}123`
    }
    changeUsername(){
        return `${this.name.toUpperCase()}`
    }
}

const chai=new User("Chai", "chai@example.com", "123456");
console.log(chai.encryptPassword());
console.log(chai.changeUsername());