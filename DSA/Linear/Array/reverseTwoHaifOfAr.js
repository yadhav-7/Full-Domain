//reverse the first and second half of an array
let ar = [1,2,3,4,5,6,7,8]
let left = 0
let mid = Math.floor((ar.length/2) - 1)


while(left<mid){
  let temp  = ar[left]
  ar[left] = ar[mid]
  ar[mid] = temp
  mid--
  left++
}

let right = ar.length-1
mid = Math.floor((ar.length+1)/2)
while(mid<right){
  let temp = ar[mid]
  ar[mid] = ar[right]
  ar[right] = temp 
  mid++
  right--
}

console.log(ar)