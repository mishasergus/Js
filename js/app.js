// console.log(4=='4');
// console.log(4==='4');
// console.log(4=="4");

// console.log(c);//undefined

// let a = 5;
// const b = "Mikhailo"
// var c = true;
// let arr = [1,2,3,4,5];
// let obj = {
//     'name': "Mikhailo",
//     'age': 20,
//     'isStudent': true
// }

// a = confirm("Is a greater than 3?");
// if (a) {
//     console.log("a is greater than 3");
// }
// else if (!a) {
//     console.log("a is less than 3");
// }
// else {
//     console.log("a is equal to 3");
// }
// a = 3;
// console.log((a > 3) ? "a is greater than 3" : (a < 3) ? "a is less than 3" : "a is equal to 3");


// Number
//bigint
//string
//boolean

// function add(a, b) {
//     return a + b;
// }

// const minus = function(a, b) {
//     return a - b;
// }

// const mult = (a, b) => a * b;

// console.log(add(5, 10));
// console.log(minus(5, 10));
// console.log(mult(5, 10));

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let max = Math.max(...arr);
// console.log(max);

///////////////////////////////////////

// let a;
// do{
//     a = prompt("Enter a three-digit number:");
//     try{
//         let x = Number(a);
//         if (isNaN(x)) {
//             throw new Error("Not a number");
//         }
//     }
//     catch (error) {
//         console.log(error.message);
//         a = "";
//     }
// }while (a.length !== 3);
// a = Number(a)%100;
// a = Math.floor(a/10);
// console.log(a);

// do{
//     a = prompt("Enter a five-digit number:");
//     try{
//         let x = Number(a);
//         if (isNaN(x)) {
//             throw new Error("Not a number");
//         }
//     }
//     catch (error) {
//         console.log(error.message);
//         a = "";
//     }
// }while (a.length !== 5);
// a = Array(...a);
// a.unshift(a[a.length-1]);
// a.pop();
// a = String(a);
// console.log(a);
///////////////////////////////////////
const numbEnter = function() {
    let a;
    while (true){
        a = prompt("Enter a number:");
        try{
            let x = Number(a);
            if (isNaN(x)) {
                throw new Error("Not a number");
            }
            return x;
        }
        catch (error) {
            console.log(error.message);
            a = "";
        }
    }

}
///////////////////////////////////////
// let a = numbEnter();
// let b = numbEnter();
// console.log((a > b) ? a : (a < b) ? b : "a and b are equal");

// a = numbEnter();
// console.log((a % 5 === 0) ? "Cratne" : "Ne kratne");

// a = prompt("Enter a planet:");
// console.log((a.toLowerCase() === "earth") ? "Welcome to Earth!" : "You are not on Earth!");
///////////////////////////////////////
// let a;
// do {
//     a = prompt("2+2*2 = ?");
// }while (a !== "6");

// a = 1000;
// let n = 0;
// do{
//     a /= 2;
//     n++;
// }while (a > 50);

// console.log(`a = ${a}, n = ${n}`);
///////////////////////////////////////
// let a = numbEnter();

// const isPrime = function(num) {
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//     return true;
// }

// console.log((a > 1 && isPrime(a)) ? "Prime" : "Not prime");

///////////////////////////////////////


// const multiplyTable = function(num) {
//     let iter = "";
//     for (let i = 1; i <= 10; i++) {
//         iter += `|${num} x ${i} = ${num * i}|`;
//     }
//     console.log(iter);
// }
// for (let i = 2; i < 10; i++) {
//     multiplyTable(i);
// }