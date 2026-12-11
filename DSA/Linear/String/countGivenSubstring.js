//Count how many times a given substring occurs.
let str = 'JavaScript is Java and Java is powerful';
let sub = 'Java';
let count = 0
let index = 0
while((index = str.indexOf(sub,index))!==-1){
  count++
  index+=sub.length
}
console.log(count)