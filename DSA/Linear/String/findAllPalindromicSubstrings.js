// Find all palindromic substrings in a string
let str = 'malayalam'
let res = []
function findPalindrome(left,right){
  while(left>=0&&right<str.length&&str[left]===str[right]){
    res.push(str.substring(left,right+1))
    left--
    right++
  }
}
for(let i = 0 ; i < str.length ; i++){
  findPalindrome(i,i)
  findPalindrome(i,i+1)
}
console.log(res)