class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
       let bag = new Map()

       for(let num of nums){
        if(!bag.has(num)){
            bag.set(num, [num])
        }else{
            bag.get(num).push(num)
        }
       }

       let frequent = Array.from(bag.values())

       frequent.sort( (a,b) => {
        return b.length - a.length
       })

       return frequent.slice(0, k).map( a => a[0])
    }
}
