// Find the longest non-repeating substring.
let str = 'abcabcdab'
let longest = ''
let left = 0
let right = 0
let set = new Set()
while(right<str.length){
  while(set.has(str[right])){
    set.delete(str[left])
    left++
  }
  set.add(str[right])
  if(right-left +1 > longest.length){
    longest = str.substring(left,right+1)
  }
  right++
}
console.log(longest)