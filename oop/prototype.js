// let myName="shivansh   "
// console.log(myName.truelength);


let myheroes=["thor", "spiderman", "ironman"];
let heropower={
    thor: "hammer",
    spiderman: "sling",
    ironman: "suit",
    getSpiderPower: function() {
        console.log(`spiderman power is ${this.spiderman}`);
    }
}

Object.prototype.hitesh=function() {
    console.log("hitesh is present in all objects");
}

heropower.hitesh()

const user={
    username: "shivansh",
    email: "shivansh@example.com"
}
const Teacher={
    makeVideo: true
}
const TeachingSupport={
    isAvailable: false
}
const TASupport={
    makeAssignment: "JS Assignment",
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__=user;

Object.setPrototypeOf(TeachingSupport, Teacher);

let anotherUsername="ChaiaurCode     "
String.prototype.truelength=function() {
    console.log(`true length is ${this.trim().length}`);
}
anotherUsername.truelength();