class User{
    constructor(name){
        this.name=name;
    }
    logMe(){
        console.log(`My name is ${this.name}`)
    }
}

class Teacher extends User{
    constructor(name, role){
        super(name);
        this.role=role;
    }
    addCourse(){
        console.log(`My name is ${this.name} and my role is ${this.role} and added a new course`);
    }
}

const chai=new Teacher("Chai", "Teacher");
chai.logMe();
chai.addCourse();

//use instanceof operator to check if chai is instance of Teacher or User
console.log(chai instanceof Teacher); // true
console.log(chai instanceof User); // true

