// for of
const arr=[1,2,3,4,5]
for (const num of arr) {
    console.log(num);  
}

const greetings="hello world"
for (const greet of greetings) {
    console.log(greet);
    
}


//maps   (unique values)
const map=new Map()
map.set('IN','India')
map.set("UK","United Kingdom")
map.set('FR',"France")
map.set('IN','India')
console.log(map);

for (const [key,value] of map) {
    console.log(key,":",value);    
}

const obj={
    'game1':'COD'
    ,'game2':"NFS"
}
//cannot iterate obj using for of
