// Find the longest palindromic substring.
let str = 'hele'
let longest = ''
function isPalindrome(left , right ){
  let sub = ''
  while(left>=0&&right<str.length&&str[left]===str[right]){
    sub=str.substring(left,right+1)
    if(sub.length>longest.length)longest = sub
    left--
    right++
  }
}
for(let i =  0 ; i < str.length ; i++){
  isPalindrome(i,i)
  isPalindrome(i,i+1)
}
console.log(longest)