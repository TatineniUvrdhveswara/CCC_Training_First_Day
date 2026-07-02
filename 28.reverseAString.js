let name="Rahul";
let reversed=name.split("").reverse().join("");
console.log(reversed);


let str = "Hello";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}

console.log(reversed);