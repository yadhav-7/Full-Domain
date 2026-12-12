// Find the extra character present in one string but not another
let str1 = "abcd";
let str2 = "abcde";
let obj = {}

function extraChar(str1,str2){
  for(let char of str1){
    obj[char] = (obj[char]||0)+1
  }
  for(let char of str2){
    if(!obj[char])return char
  }
}
  if(str1.length<str2.length){
    console.log(extraChar(str1,str2))
  }else{
     console.log(extraChar(str2,str1))
  }
