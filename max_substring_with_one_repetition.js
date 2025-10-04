const input = "bcbbbcba"

let l = 0
let r = 0
const map = {}
let max = 1

while (r<input.length){
  if(map[input[r]]){
    map[input[r]]++
  }else {
    map[input[r]] = 1
  }
  console.log("r",r)
  while (map[input[r]] > 2) {
    console.log("l",l)
    map[input[l]]--
    if (map[input[l]] === 0) {
      delete map[input[l]]
    }
    l++
    console.log(map)
  }
  max = Math.max(max, r - l + 1)
  r++  
}

console.log(max)
console.log(input.substring(l,r))