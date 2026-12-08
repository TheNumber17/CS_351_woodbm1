function wait(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms);
    });
}
/*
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
*/
const p = wait(1000);
console.log(p);

async function countdown(){
    console.log("Ready...");
    await wait(1000);
    console.log("Set...");
    await wait(1000);
    console.log("Go!");
}

countdown();
console.log("Waiting for race to start...");