// Find the all missing numbers in an unsorted array
function findMissing(ar,n) {
  let max = Math.max(...ar)
  let res = []
  let set = new Set(ar)
  let i = 1
  let count = 0
  while(i<=max){
    if(!set.has(i))res.push(i)
    i++
  }
  return res
}
let ar = [5,1,3,2,4,8,11,15,13]
console.log(findMissing(ar,5))