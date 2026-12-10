// find the second largest odd number using reduce
let ar = [10,9,8,7,6,5,4,3,2,1]
let newAr = ar.reduce((acc,curr)=>{
  if(acc.large<curr&&curr%2===0){
    acc.sl = acc.large
    acc.large = curr
  }else if(acc.sl<curr&&acc.large>curr&&curr%2===0){
    acc.sl=curr
  }
  return acc
},{large:-Infinity,sl:-Infinity})
console.log(newAr.sl)