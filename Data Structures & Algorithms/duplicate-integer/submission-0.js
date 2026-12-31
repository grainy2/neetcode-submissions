class Solution {

    hasDuplicate(nums) {
        const bag = new Set() 
        for (let i=0; i<nums.length; i++){
            if(bag.has(nums[i])){
                return true
            }
            bag.add(nums[i])
        }

        return false
    }
}
