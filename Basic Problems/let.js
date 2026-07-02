//reassign
//redeclare - but not in same scope

function hello() {
    let x=10;
    //let x=20;//gives error
}

function hello2() {
    let x=22;
}

let name = "Afreen";
let age = 20;
age = 27;
console.log(`Name: ${name} and Age: ${age}`);