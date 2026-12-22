const obj={
    js:'javascript',
    cpp:"C++",
    rb:'ruby',
    swift:"swift by apple"
}

for (const key in obj) {
    console.log(`${key} shortcut for ${obj[key]}`);   
}


//using for in loop for arrays
arr=["a",'b','c','d','e']
for (const key in arr) {
    console.log(arr[key]);
    
}