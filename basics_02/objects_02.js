//const User=new Object()           singleton object

const User={}
User.id="123asd"
User.name="shiva"
User.isLoggedIn=false

const anotherUser={
    email:"sdadasd@gmail.com",
    fullname:{
        userfullname:{
            firstname:"shiva",
            lastname:"baliyan"
        }
    }
}

console.log(anotherUser.fullname.userfullname.lastname);

const obj1={1:"A",2:"B"}
const obj2={3:"C",4:"D"}
const obj3=Object.assign({},obj1,obj2)  //if written (obj1,obj2) the values actually go in obj1

const obj4={...obj1,...obj2}    //spreadingg

console.log(obj3);
console.log(obj4);


//to get all the keys of an object as an array
console.log(Object.keys(User))
//to get all the values of an object as an array
console.log(Object.values(User))

console.log(Object.entries(User))

//check if that key is there
console.log(User.hasOwnProperty('isLoggedIn'));


const course={
    coursename:"js playlist",
    price:"999",
    courseInstructor:"hitesh"
}

const {courseInstructor: instructor}=course
console.log(instructor);
