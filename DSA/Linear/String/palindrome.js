//Check whether a string is a palindrome using substrings.
let str = 'madam'
let palindrome = true
let left = 0
let right = str.length-1
while(left<right){
  if(str[left]!==str[right]){
    palindrome=false
    break
  }
  left++
  right--
}
if(palindrome){
  console.log('it is palindrome')
}else{
  console.log('it is not palindrome')
}