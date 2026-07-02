function isPrime(n) {
    if (n <= 1) {
        return "Not a Prime";
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return "Not a Prime";
        }
    }

    return "Prime";
}

console.log(isPrime(13));
console.log(isPrime(8));