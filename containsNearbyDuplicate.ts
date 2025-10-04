function containsNearbyDuplicate(nums: number[], k: number): boolean {

  let l=0
  let r=1

  while (l<nums.length -1){
    console.log(l,r)
    // console.log(nums[l],nums[r])

    if(nums[l] === nums[r] && (r-l)<=k){
      return true
    }

    if(r<nums.length-1){
      r++
    }else {
      l++
    }
  }

  return false
};


console.log(containsNearbyDuplicate([1,2,3,1,2,3],2))