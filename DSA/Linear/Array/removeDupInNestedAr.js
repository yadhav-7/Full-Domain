// Remove duplicate elements from a nested array using recursion.
function revemeDup(ar,res){
  for(let i = 0 ; i < ar.length ; i++ ){
    if(Array.isArray(ar[i])){
      revemeDup(ar[i],res)
    }else{
      if(!res.has(ar[i])){
        res.add(ar[i])
      }
    }
  }
  return res
}
let ar = [1, 2, [2, 3, [3, 4, 1]], 5, 5]
let set = new Set()
console.log(revemeDup(ar,set))