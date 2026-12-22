const code=['js','ruby','java','python','cpp']
// code.forEach( function(item) {
//     console.log(item);
// })

// for each does not return any values

code.forEach((i)=> {
    console.log(i);
    
})

function printme(item){
    console.log(item);
}
code.forEach(printme)

code.forEach((item,index,arr)=>{
    console.log(item,index,arr);
    
})

const myCoding=[
    {
        langname:"javascript",
        filename:"js"
    },
    {
        langname:"c++",
        filename:"cpp"
    },
    {
        langname:"python",
        filename:"py"
    }
    
]
myCoding.forEach((item)=>{
    console.log(item.langname);
    
})