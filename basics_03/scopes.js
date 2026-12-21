let a=300
const b=43
var c=34
if(true){
    let a=10
    const b=20
    var c=30    //scope issues
}

console.log(a);
console.log(b);
console.log(c);


function one(){
    const username="shiva"
    function two(){
        const website="youtube"
        console.log(username);
    }
    //console.log(website);   cannot do this parent cannot access child
    two()
}

one()



if(true){
    const username="shivansh"
    if(username==="shivansh"){
        const website="youtube"
        console.log(username+website)
    }
    //console.log(website);  outside scope
}

//console.log(username);   outside scope


// ******************** interesting function declaration *****************
console.log(addone(5))
function addone(num){
    return num+1
}

//console.log(addTwo(5))     hoisting 
const addTwo=function(num){
    return num+2
}

