const input = [1,2,3,6,8,10,12,15,26,32,36,40,45,50,60,70];
const binarySearch = (arr, target) => {
  const mid = Math.floor(arr.length / 2);
  const midValue = arr[mid];
  
  if (midValue === target) { 
    return mid;
  }

  if (target < midValue) {
    return binarySearch(arr.slice(0, mid), target);
    
  }
  if (target > midValue) {
    return binarySearch(arr.slice(mid + 1), target);
  }

 return -1;
}

console.log(binarySearch(input, 52));


