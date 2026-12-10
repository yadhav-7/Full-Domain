// Find the second-smallest element in an array.
function secondSmall(ar){
  let small = Infinity
  let secondSmall = Infinity
  for(let i = 0 ; i < ar.length ; i++){
    if(ar[i]<small){
      secondSmall = small
      small = ar[i]
    }else if(ar[i]<secondSmall&&ar[i]>small){
      secondSmall = ar[i]
    }
  }
  return secondSmall
}
let ar = [2,4,3,1,5]
console.log(secondSmall(ar))