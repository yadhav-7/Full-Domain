//Reverse an array without using built-in methods
let ar = [1, 2, 3, 4, 5]
function reverseAr(ar) {
    let start = 0
    let end = ar.length - 1
    while (start < end) {
        let temp = ar[start]
        ar[start] = ar[end]
        ar[end] = temp
        start++
        end--
    }
    return ar
}

console.log(reverseAr(ar))