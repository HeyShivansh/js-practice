const promiseOne=new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async operation completed");
        resolve();
    }, 2000)
});

promiseOne.then(function(){
    console.log("Promise resolved");
});

new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log("Async task2 completed");
        resolve();
    }, 2000)
}).then(function(){
    console.log("Promise2 resolved");
});

const promiseThree=new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"John",email:"john@example.com"});
    }, 2000)
});

promiseThree.then(function(user){
    console.log(user);
});

const promiseFour=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=false;
        if(!error){
            resolve({username:"Jane",email:"jane@example.com"});
        }
        else{
                    reject("Error: Something went wrong");
        }

    }, 2000)
});

const username=promiseFour.then(function(user){
    console.log(user);
    return user.username;
}).then(function(username){
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally(()=>{
    console.log("finally Promise4 completed");
})

const promiseFive=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=true;
        if(!error){
            resolve({username:"Jane",password:"123"});
        }
        else{
                    reject("Error: JS went wrong");
        }
    }, 2000)
});
async function consumePromiseFive(){
    try{
        const user=await promiseFive;
        console.log(user);
    } catch (error) {
        console.log(error);
    }
}
consumePromiseFive();

async function getAllUsers(){
   try{ 
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    const data=await response.json();
    console.log(data);
} catch (error) {
    console.log(error);
}}
getAllUsers();
