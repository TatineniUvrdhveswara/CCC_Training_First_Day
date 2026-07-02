function countCharacter(str, ch) {
    let count = 0;
    for (let c of str) {
        if (c === ch) {
            count++;
        }
    }
    return count;
}
console.log(countCharacter("programming", "m")); 