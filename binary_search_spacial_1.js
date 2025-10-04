const input = [1,2,3,6,8,10,12,15,26,32,36,40,45,50,60,70];

const binarySearch = (arr, target) => {
  let l =  0;
  let r = arr.length - 1;

  while(l < r){
    const mid = Math.floor((l+r)/ 2);
    const midValue= arr[mid]
    if (midValue === target)
      return mid
    if (midValue> target){
      r = mid
      continue
    }else {
      l = mid+1
    }
  }
  return -1
}

console.log(binarySearch(input, 50));


