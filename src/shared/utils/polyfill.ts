// @ts-nocheck

import 'react-native-url-polyfill/auto';
window.addEventListener = () => {};

if (typeof global !== 'undefined' && typeof window === 'undefined') {
  global.window = global;
}

window.location = {
  href: 'https://www.google.com',
  pathname: '/',
  search: '',
  assign: () => {},
  reload: () => {},
  replace: () => {},
};

if (!window.document) {
  window.document = {
    createElement: () => ({style: {}}),
    getElementById: () => null,
    querySelector: () => null,
    addEventListener: () => {},
    removeEventListener: () => {},
    body: {
      appendChild: () => {},
    },
    // Add anything else your library might need
  };
}

class EventEmitter {
  constructor() {
    // Store event listeners in a map where the key is the event name
    // and the value is an array of listener functions
    this.events = {};
  }

  // Register a listener for the given event
  on(eventName, listener) {
    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(listener);
  }

  // Register a listener for the given event that will only be called once
  once(eventName, listener) {
    const onceListener = (...args) => {
      // Remove the listener after it has been called once
      this.off(eventName, onceListener);
      listener(...args);
    };
    this.on(eventName, onceListener);
  }

  // Remove a specific listener for the given event
  off(eventName, listener) {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName].filter(
        l => l !== listener,
      );
    }
  }

  // Emit an event with optional data
  emit(eventName, payload) {
    if (this.events[eventName]) {
      this.events[eventName].forEach(listener => {
        listener(payload);
      });
    }
  }
}

if (!window.FPI) {
  window.FPI = {};
}

window.FPI.event = new EventEmitter();
window.FPI.state = new Proxy(
  {},
  {
    get(target, prop) {
      if (!window.FPIState) {
        throw new Error('Could not read application state!');
      }

      return window.FPIState[prop.toString()];
    },
  },
);

Object.defineProperty(window, 'FPI', {
  value: window.FPI,
  writable: false,
  configurable: false,
  enumerable: true,
});

Object.freeze(window.FPI);
