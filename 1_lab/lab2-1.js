function isInteger(num) {
    if (typeof num !== "number") {
        return false;
    }

    if (num % 1 === 0) {
        return true;
    } else {
        return false;
    }
}

function findPrimes(a, b) {
    for (let i = a; i <= b; i++) {

        if (i < 2) {
            continue;
        }

        let isPrime = true;

        for (let j = 2; j < i; j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            console.log(i);
        }
    }
}