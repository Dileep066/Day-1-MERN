let sentence = "Hey Welcome to JavaScript";
let count = 0;

for (let i = 0; i < sentence.length; i++) {
    if (sentence[i] !== " ") {
        count++;
    }
}

console.log(count);