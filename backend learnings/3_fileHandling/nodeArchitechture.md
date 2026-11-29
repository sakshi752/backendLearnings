# Node.js Event Loop & Thread Pool

## 1. How Node.js Handles Requests

- A client sends a request to the server.
- Node.js receives the request and executes the JavaScript code using the **Event Loop**.
- The Event Loop handles callbacks and asynchronous operations.
- JavaScript callbacks are processed one at a time (FIFO in the relevant queues).

## 2. Types of Operations

There are two types of operations:

### A. Blocking Operations (Synchronous)

- A synchronous operation blocks the main thread until the operation is completed.
- During this time, the Event Loop cannot execute other JavaScript callbacks.

**Example:**

```js
const fs = require("fs");

const data = fs.readFileSync("text.txt", "utf-8");

console.log(data);
```

### B. Non-blocking Operations (Asynchronous)

- An asynchronous operation does not block the main JavaScript thread while waiting for the task to complete.
- Node.js can continue handling other work.
- Once the operation completes, its callback or continuation is scheduled for execution.

**Example:**

```js
const fs = require("fs");

fs.readFile("text.txt", "utf-8", (err, data) => {
    console.log(data);
});

console.log("Other work");
```

## 3. Thread Pool

- Node.js uses a thread pool (provided by libuv) to perform certain tasks in the background.
- It helps execute operations without blocking the main JavaScript thread.
- By default, the thread pool has **4 threads**.
- We can change its size using the `UV_THREADPOOL_SIZE` environment variable.

**Examples of operations that use the thread pool:**
- Certain file system operations.
- Some DNS operations.
- Crypto operations.
- Compression operations (zlib).

## 4. Important Points

- Node.js JavaScript execution is primarily single-threaded.
- The Event Loop helps Node.js handle asynchronous operations efficiently.
- Not all asynchronous operations use the thread pool. For example, network I/O generally uses the operating system's non-blocking I/O mechanisms.
- Blocking the main thread can affect the performance of the entire application.
- For high-scale applications, prefer non-blocking operations wherever possible.

## Quick Revision

| Concept | Meaning |
|---|---|
| Event Loop | Coordinates execution of callbacks and asynchronous tasks |
| Blocking | Stops the main thread until an operation completes |
|