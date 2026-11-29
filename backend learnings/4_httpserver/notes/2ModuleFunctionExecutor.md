## Module Wrapper Function

- Node.js wraps every CommonJS module's code inside a function before executing it.
- This function is called the Module Wrapper Function.
- It provides module scope, preventing variables in different modules from interfering with each other.
- It provides five parameters:

1. exports: Used to export values from a module.
2. require: Used to import other modules.
3. module: Represents the current module.
4. __filename: Absolute path of the current file.
5. __dirname: Absolute path of the current directory.

### Wrapper Function Syntax

(function(exports, require, module, __filename, __dirname) {
    // Module code
});

### Execution Flow

1. Node.js receives the file.
2. Reads the file.
3. Wraps the code inside the wrapper function.
4. Provides the five parameters.
5. Executes the wrapper function.
6. Makes module.exports available to other modules.

Note: The Module Wrapper Function is a CommonJS mechanism.