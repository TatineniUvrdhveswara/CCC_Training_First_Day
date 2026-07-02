let num1=10;
let num2=20;

console.log(`Before swapping: num1=${num1}, num2=${num2}`);

let temp=num1;
num1=num2;
num2=temp;

console.log(`After swapping: num1=${num1}, num2=${num2}`);

num3=30;
num4=40;
num3=(num3+num4)-num3;
num4=(num3+num4)-num4;
num3=(num3+num4)-num3;
console.log(`After swapping: num3=${num3}, num4=${num4}`);