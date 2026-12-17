/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function(s) {
    const n=s.length;
    const aCode="a".charCodeAt(0)
    let revDeg=0

    for (let i=0;i<n;i++){
        revDeg+=(i+1) *(26 -(s.charCodeAt(i)- aCode))
    }
    return revDeg
};