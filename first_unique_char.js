function firstUniqChar(s) {
    const map = {}
    for (let i=0; i<s.length;i++){
      if(map[s[i]]){
        map[s[i]]++
      }
      else {
        map[s[i]]=1
      }
    }

    for(let j = 0; j<s.length; j++){
      if(map[s[j]]===1){
        return j
      }
    }
    return -1
};

console.log(firstUniqChar("ccarrllooss"))