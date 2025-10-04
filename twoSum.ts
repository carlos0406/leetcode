function twoSum(nums: number[], target: number): number[] {
  let i = 0
  let map:any ={}
  while (i<nums.length){
    const search = target-nums[i]
    if(map[search]!== undefined){
      return [map[search],i]
    }else {
      map[nums[i]]=i
    }
    i++
  }
  return [0,0]
};

console.log(twoSum([3,2,4],6))