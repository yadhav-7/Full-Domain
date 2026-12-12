//Remove extra whitespaces from a string
let str = "  Hello    World   JavaScript  ";
function removeSpace(str){
  let res = ''
  let space = false
  for(let char of str){
    if(char===' '){
      if(res.length>0)space = true
    }else{
      if(space){
        res+= ' '
        space = false
      }
      res+=char
    }
  }
  return res
}
console.log(removeSpace(str))