// Experiment 1.1: Create a custom EventEmitter that triggers "greet" and "exit"
const EventEmitter = require('events');

class CampusEmitter extends EventEmitter {}

const emitter = new CampusEmitter();

emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js EventEmitter.`);
});

emitter.on('exit', (code = 0) => {
  console.log(`Exiting gracefully with status code: ${code}`);
});

emitter.emit('greet', 'Kavi');
emitter.emit('greet', 'Students');
emitter.emit('exit', 0);
