/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var findPermutationDifference = function(s, t) {
    let total=0
    let n=Math.max(s.length,t.length)
    for(let i=0;i<n;i++){
        let indexTIterate=t.indexOf(s[i])
        total +=Math.abs(i-indexTIterate)
    }
    return total
};