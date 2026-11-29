# Node.js Modules

## What are Modules?

When we divide our entire project into smaller, manageable parts, each part can be called a **module**.

In Node.js, modules are reusable pieces of code that help us organize our application into smaller files.

Instead of writing everything in one file, we divide our code into multiple modules and reuse them wherever needed.

## Types of Modules in Node.js

There are mainly **3 types of modules**:

### 1. Core Modules (Built-in Modules)

- Modules provided by Node.js itself.
- We don't need to install them separately.

**Examples:**
- `fs` – File system operations
- `http` – Create HTTP servers
- `path` – Work with file paths
- `os` – Get operating system information

**Example:**

```js
const fs = require("fs");
```

### 2. Local Modules (Custom Modules)

- Modules that we create ourselves in our project.
- We can export functionality from one file and import it into another file.

**Example:**

**math.js**

```js
const add = (a, b) => a + b;

module.exports = add;
```

**index.js**

```js
const add = require("./math");

console.log(add(10, 20)); // 30
```

### 3. Third-party Modules

- Modules created by other developers.
- We install them using npm (Node Package Manager).

**Examples:**
- Express
- Mongoose
- bcrypt
- jsonwebtoken

**Installation:**

```bash
npm install express
```

**Importing:**

```js
const express = require("express");
```

## Quick Revision

| Type | Meaning | Examples |
|---|---|---|
| Core | Built into Node.js | fs, http, path |
| Local | Created by us | math.js |
| Third-party | Installed using npm | Express, Mongoose |