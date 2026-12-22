//for loop

for (let index = 0; index < 10; index++) {
    const element = index;
    console.log(element);
}


for (let index = 0; index < 10; index++) {
    console.log(`outer loop value : ${index}`);
    for (let j = 0; j < 5; j++) {
    console.log(`outer value ${index} inner val : ${j}`);
}
}

let arr=["flash","batman","superman"]
for (let index = 0; index < arr.length; index++) {
    const element = arr[index];
    console.log(element);
    
}


for (let index = 0; index < 10; index++) {
    if(index===5) break;
    console.log(index);
}

for (let index = 0; index < 10; index++) {
    if(index===5) continue;
    console.log(index);
}