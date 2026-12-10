// Find the first missing number in an unsorted array
function findMissing(ar) {
  let set = new Set(ar)
  let i = 1

  for(let i = 0 ; i < ar.length ; i++){
    if(!set.has(i+1))return i+1
  }
  return false
}
let ar = [5,1,3,2,4]
console.log(findMissing(ar))