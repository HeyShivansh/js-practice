function multiplyBy5(x) {
    return x * 5;
}
multiplyBy5.power=2;  
console.log(multiplyBy5(10)); // 50
console.log(multiplyBy5.power); 
console.log(multiplyBy5.prototype);

function createUser(username, score) {
    this.username = username;
    this.score = score;

}

createUser.prototype.increment = function()    {
    this.score++;

}
createUser.prototype.printMe = function() {
    console.log(`${this.username} has logged in with score ${this.score}`);
}

const chai=new createUser("Chai", 5);
const tea=new createUser("Tea", 10);

chai.increment();
chai.printMe();
tea.printMe();
