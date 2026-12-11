//Find all substrings that start with a particular character.
let str = 'JavaScript'
let res = ''
let char = 'a'
for(let i = 0 ; i < str.length ; i++){
  if(char===str[i]){
    res+=char
    for(let j = i+1 ; j <= str.length ; j++){
      console.log(res)
      res+=str[j]
    }
    res = ''
  }
}