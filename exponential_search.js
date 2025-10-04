const input = [1,2,3,6,8,10,12,15,26,32,36,40,45,50,60,70];

const binarySearch = (arr, target,l,r) => {
  console.log("entrou na b search")
  const mid = Math.floor((l+r)/ 2);
  const midValue = arr[mid];
  
  if (midValue === target) { 
    return mid;
  }

  if (target < midValue) {
    return binarySearch(arr,target, l, mid-1);
    
  }
  if (target > midValue) {
    return binarySearch(arr,target,mid +1, r);
  }

 return -1;
}

const exponentialSearch = (arr, target) => {
  if (arr[0] ==target ) return 0
  let n = arr.length
  let i = 1

  while(i<n && arr[i] < target)
    i = i*2
  if (arr[i] === target){
    return i
  }
  let l =Math.floor(i/2)
  console.log(arr,target,l,i)
  return binarySearch(arr,target,l,Math.min(i, n - 1))

}

console.log(exponentialSearch(input,15))