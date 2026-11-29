# Global Objects in Node.js

- In Node.js, global objects are built-in objects, functions, and variables that are accessible throughout your application without explicitly importing or requiring them.
- Think of them as built-in utilities that Node.js makes accessible everywhere.
- In browsers, we have the `window` object. In Node.js, we have the `global` object (and the standard JavaScript `globalThis`).

## Examples of Global Objects

### 1. `global`
Provides access to the global namespace.

```js
console.log(global); // Outputs the global object
```

### 2. `console`
Used to print messages and information.

```js
console.log("Hello World");
console.error("Something went wrong");
```

### 3. `setTimeout()`
Executes a callback function once after a specified delay.

```js
console.log("Start");

setTimeout(() => {
    console.log("Inside Timeout");
}, 2000);

console.log("End");
```

### 4. `setInterval()`
Executes a callback function repeatedly after a specified time interval.

```js
let count = 0;

const interval = setInterval(() => {
    console.log(`Interval Count: ${++count}`);

    if (count === 3) {
        clearInterval(interval);
    }
}, 1000);
```

## Quick Revision

| Global | Purpose |
|---|---|
| `global` | Access global namespace |
| `console` | Print messages |
| `setTimeout()` | Execute once after a delay |
| `setInterval()` | Execute repeatedly |
| `clearTimeout()` | Cancel a timeout |
| `clearInterval()` | Stop an interval |
| `process` | Access Node.js process information |
| `Buffer` | Handle binary data |

> **Important:** `global` and `console` are objects, whereas `setTimeout()` and `setInterval()` are functions. All are available globally in Node.js.