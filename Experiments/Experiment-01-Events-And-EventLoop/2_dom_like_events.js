// Experiment 1.2: Simulate DOM-like event handling in Node.js using events
const EventEmitter = require('events');

class MockElement extends EventEmitter {
  constructor(tagName) {
    super();
    this.tagName = tagName;
  }

  addEventListener(eventName, listener) {
    this.on(eventName, listener);
  }

  removeEventListener(eventName, listener) {
    this.off(eventName, listener);
  }

  dispatchEvent(eventName, detail = {}) {
    this.emit(eventName, { type: eventName, target: this.tagName, detail });
  }
}

const button = new MockElement('button#submit');

const onClick = (event) => {
  console.log(`[${event.type}] triggered on <${event.target}>`, event.detail);
};

button.addEventListener('click', onClick);
button.addEventListener('hover', (event) => {
  console.log(`[${event.type}] mouse entered <${event.target}>`);
});

button.dispatchEvent('hover');
button.dispatchEvent('click', { x: 120, y: 45 });

button.removeEventListener('click', onClick);
button.dispatchEvent('click', { x: 140, y: 60 }); // no output after removal
