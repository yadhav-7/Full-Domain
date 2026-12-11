//Flatten a nested array without recursion.
function flatternAr(ar){
  let stack = [...ar].reverse()
  let res = []
  while(stack.length>0){
    let val = stack.pop()
    if(Array.isArray(val)){
      for(let i = 0 ; i < val.length ; i++){
        stack.push(val[i])
      }
    }else{
      res.push(val)
    }
  }
  return res
}
let arr = [1, 2, [3, 4, [5, 6]], 7, [8, 9]]
console.log(flatternAr(arr))