// IMMEDIATELY INVOLKED FUNCTION EXPRESSIONS (IIFE)
//named iife
(function chai(){
    console.log(`DB CONNECTED`);
})();

((name) => {
    console.log(`db connected 2 ${name}`);
})("shiva");

