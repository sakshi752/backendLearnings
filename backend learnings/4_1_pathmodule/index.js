const path = require("path")

console.log("filename ",__filename);

console.log("dirname ",__dirname);

// now if we are making a school management system and we want output as following path

// eg. folders/students/data.txt

// 1. Join()
const filepath = path.join("folders","students","data.txt");
console.log("file path using path module ",filepath);

const parsedDataPath = path.parse(filepath)
const resolvedPath = path.resolve(filepath)
const extname = path.extname(filepath)
const basename = path.basename(filepath)
const dirname = path.dirname(filepath)

console.log({
    parsedDataPath,
    resolvedPath,
    extname,
    basename,
    dirname
})


