//Move all zeros to the right side of an array with minimum time complexity.
let arr = [0, 1, 0, 3, 12];
function moveZeros(ar){
  let left = 0
  let right = 1
  while(right<ar.length){
    if(ar[left]!==0){
      left++
    }else if(ar[right]===0){
      right++
    }else{
      let temp = ar[left]
      ar[left++] = ar[right]
      ar[right++] = temp
    }
  }
  return ar
}
console.log(moveZeros(arr))