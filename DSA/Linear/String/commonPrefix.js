// Find the longest common prefix among strings
let arr = ["flower", "flow", "flight"]
function longest(ar){
  let prefix = ''
  for(let i = 0 ; i < ar[0].length ; i++){
    let char = ar[0][i]
    
    for(let j = 1; j < ar.length; j++){
      if(ar[j][i]!==char)return prefix
    }
    prefix += char
  }
  return prefix
}
console.log(longest(arr))