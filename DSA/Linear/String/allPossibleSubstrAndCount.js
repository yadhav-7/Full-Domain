//Print and count all substring 
let str = 'abcd'
let count = 0
for(let i = 0 ; i < str.length ; i++){
  for(let j = i+1 ; j < str.length+1 ; j++){
    count++
    console.log(str.slice(i,j))
  }
}
console.log(count) 