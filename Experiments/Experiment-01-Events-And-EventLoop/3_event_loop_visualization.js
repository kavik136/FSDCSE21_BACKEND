// Experiment 1.3: Visualize the Node.js event loop using
// setTimeout, setImmediate, and process.nextTick

console.log('1. Synchronous start');

setTimeout(() => {
  console.log('4. setTimeout (timers phase)');
}, 0);

setImmediate(() => {
  console.log('5. setImmediate (check phase)');
});

process.nextTick(() => {
  console.log('3. process.nextTick (microtask - highest priority)');
});

Promise.resolve().then(() => {
  console.log('3.5. Promise.then (microtask queue)');
});

console.log('2. Synchronous end');
