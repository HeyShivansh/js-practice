const mynum=[1,2,3,4,5,6,7,8,9]
let newnums=mynum.filter((num)=> num>4)
console.log(newnums);


const anothernum=[]
mynum.forEach((num)=>{
    if(num>4){
        anothernum.push(num)
    }
})
console.log(anothernum);

//MAP
let num2=mynum.map((num)=> num+10)
console.log(num2);


const sumnum=mynum
                .map((num)=>num*10)
                .map((num)=>num+1)

console.log(sumnum);


//REDUCE
const mytotal=mynum.reduce(function(acc,currval){
    console.log(`acc:${acc} and currval:${currval}`);
    
    return acc+currval;
}, 0)

console.log(mytotal);


//using arrow func
const mytotal2=mynum.reduce((acc,curr)=>acc+curr,0)
console.log(mytot