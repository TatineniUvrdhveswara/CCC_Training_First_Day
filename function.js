function bhello() {
    console.log("Hello, World!");
}
function add(a,b)
{
    return a+b;
}

// anonymus function () => {}
let badd = function(a,b){
    return a+b;
}


const Add = function()
{
    console.log("Add function");
}

const Add = (a,b) => {
    return a+b;
}           

function greet(name) {
    console.log(`Hello, ${name}!`);
}


function processUser(callback) {
    callback('Rahul');
}

processUser(greet); // Output: Hello, Rahul!