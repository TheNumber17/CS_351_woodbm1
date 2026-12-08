console.log("1: start");
setTimeout(() => console.log("2: one second later"), 1000);
setTimeout(() => console.log("3: zero delay"), 0);
console.log("4: end");