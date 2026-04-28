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
let a = numbEnter();
if ( a < 0) {
    console.log(a*(-1));
}
else {
    console.log(a);
}

let hour = numbEnter();
let minute = numbEnter();
let second = numbEnter();
if (hour < 0 || hour > 23) {
    console.log("Invalid hour");
}
else if (minute < 0 || minute > 59) {
    console.log("Invalid minute");
}
else if (second < 0 || second > 59) {
    console.log("Invalid second");
}


let x = numbEnter();
let y = numbEnter();
if (x > 0 && y > 0) {
    console.log("1st quarter");
}
else if (x < 0 && y > 0) {
    console.log("2nd quarter");
}
else if (x < 0 && y < 0) {
    console.log("3rd quarter");
}
else if (x > 0 && y < 0) {
    console.log("4th quarter");
}
else if (x === 0 && y === 0) {
    console.log("Origin");
}
else if (x === 0) {
    console.log("On Y axis");
}
else if (y === 0) {
    console.log("On X axis");
}

let numb = numbEnter();
if (numb > 0 && numb <= 100) {
    for (let i = 1; i <= 100; i++) {
        if (i % numb === 0) {
            console.log(i);
        }
    }
}

let start = numbEnter();
let end = numbEnter();
for (let i = start; i <= end; i+=4) {
    console.log(i);
}

let a1 = numbEnter();

const isPrime = function(num) {
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

console.log((a1 > 1 && isPrime(a1)) ? "Prime" : "Not prime");

let firstn = numbEnter();
let secondn = numbEnter();

const lower = function(a, b) {
    return (a < b) ? a : b;
}
console.log(lower(firstn, secondn));

const pow = function(a, n) {
    let result = 1;
    for (let i = 0; i < n; i++) {
        result *= a;
    }
    return result;
}
console.log(pow(firstn, secondn));


let dodanok1 = numbEnter();
let dodanok2 = numbEnter();
let action = prompt("Enter an action (+, -, *, /):");

const calculate = function(a, b, action) {
    switch (action) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            if (b === 0) {
                console.log("Cannot divide by zero");
                return null;
            }
            return a / b;
        default:
            console.log("Invalid action");
            return null;
    }
}

console.log(calculate(dodanok1, dodanok2, action));