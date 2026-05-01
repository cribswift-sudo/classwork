//default
const hi = require("./eng")
// named exports
const {add, substract} = require("./math")

hi()
console.log(add(5, 3))
console.log(substract(10, 4))