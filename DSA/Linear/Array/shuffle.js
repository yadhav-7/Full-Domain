//shuffle an array
function shuffle(ar){
  for(let i = 0; i < ar.length - 1; i++){
    let index = i + Math.floor(Math.random() * (ar.length - i));

    let temp = ar[index];
    ar[index] = ar[i];
    ar[i] = temp;
  }
  return ar;
}

console.log(shuffle(ar));