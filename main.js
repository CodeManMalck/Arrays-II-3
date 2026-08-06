// Write your code below
words = ["three","two","a"];

function findShortestElement(words) {

    if (words.length === 0) {
        return "";
    }

    let shortest = words[0];

    for (let i = 0; i < words.length; i++) {
        if (words[i].length < shortest.length) {
            shortest = words[i];
        }
    }
    
    return shortest;
}

console.log(findShortestElement(words))