/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function(nums, k) {
    let sum=0
    nums.forEach((el)=>(sum += el));
    return sum % k
};