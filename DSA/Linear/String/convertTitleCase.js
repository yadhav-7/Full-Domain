//Remove extra whitespaces from a string
let str = " hello world   javascript"
function convertTitle(str){
  let space = false
  let res = ''
  for(let char of str){
    if(char===' '){
      space = true
    }else{
      if(space){
        res+=' '
        res+=char.toUpperCase()
      }else{
        if(res.length===0){
          res+=char.toUpperCase()
        }else{
        res+=char.toLowerCase()
        }
      }
      space = false
    }
  }
  return res
}
console.log(convertTitle(str))