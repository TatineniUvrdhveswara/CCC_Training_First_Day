function countWords(str) {
    str = str.trim();

    if (str === "") {
        return 0;
    }

    return str.split(/\s+/).length;
}

console.log(countWords("")); // 0
console.log(countWords("Hello world")); // 2


function countWords(str) {
    return str.trim().split(/\s+/).length;
}

console.log(countWords("Hello world")); // 2
console.log(countWords("I love JavaScript")); // 3