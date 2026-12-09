//find the last occurence of a number using binarySearch
let ar = [1,2,2,3,4,4,4,5,6,6,6,6,7,7,7,8,9]
function binarySearch(ar,target){
  let left = 0
  let right = ar.length-1
  let res = -1
  while(left<=right){
  
    let mid = Math.floor((left+right)/2)
    if(ar[mid]===target){
      res = mid
      left = mid+1
    }
   
    if(ar[mid]>target){
      right = mid-1
    }
    if(ar[mid]<target){
      left = mid+1
    }
  }
  return res
}
console.log(binarySearch(ar,7))