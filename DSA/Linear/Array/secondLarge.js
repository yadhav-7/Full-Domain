//Find the second-largest element in an array.
let ar = [3,1,2,5,4]
function findSecondLarge(ar){
  let large = -Infinity
  let secondLarge = -Infinity
  for(let i = 0 ;  i < ar.length ; i++){
     if(ar[i]>large){
       secondLarge = large
       large = ar[i]
     }else if(ar[i]>secondLarge&&ar[i]<large){
       secondLarge = ar[i]
     }
  }
  return secondLarge
}
console.log(findSecondLarge(ar))