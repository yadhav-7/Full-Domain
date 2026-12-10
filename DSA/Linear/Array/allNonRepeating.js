// Find all non-repeating elements in an array.
let ar = [1,2,3,1,4,5,4,6,7]
let map = new Map()
for(let value of ar){
  map.set(value,(map.has(value)||0)+1)
}
for(let [value,count] of map){
  if(count===1)console.log(`value:${value} count:${count}`)
}