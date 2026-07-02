//can't be reassigned and redeclared
const name = "Active User";
function hello() {
    const name = "User1";
    console.log(name);
}

function hello1() {
    console.log(name);
}

hello();