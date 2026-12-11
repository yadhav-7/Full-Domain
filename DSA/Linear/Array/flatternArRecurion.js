//Flatten a nested array using recursion 
let arr = [1, 2, [3, 4, [5, 6]], 7, [8, 9]]
function flatternAr(ar,res = []){
  for(let val of ar){
    if(Array.isArray(val)){
      flatternAr(val,res)
    }else{
      res.push(val)
    }
  }
  return res
}
console.log(flatternAr(arr))