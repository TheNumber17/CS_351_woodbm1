function wait(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms);
    });
}

wait(1000)
    .then(() => {
        console.log("Ready...");
        return wait(1000);
    })
    .then(() => {
        console.log("Set...");
        return wait(1000);
    })
    .then(() => {
        console.log("Go!");
    })
    .catch(err => console.error(err.message));

const p = wait(1000);
console.log(p);