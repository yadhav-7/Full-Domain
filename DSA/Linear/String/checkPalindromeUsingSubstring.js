//Check whether a string is a palindrome using substrings
let str = 'madam'
let left = 0 
let right = str.length-1
let palindrome = true
while(left<right){
  let first = str.substring(left,left+1)
  let last = str.substring(right,right+1)
  if(first!==last){
    palindrome = false
    break
  }
  left++
  right--
}
console.log(palindrome)