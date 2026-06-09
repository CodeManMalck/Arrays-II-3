// Write your code below
function findShortestElement(words){
    if(!Array.isArray(words)) throw new TypeError("must be an array");
    if(words.length <= 1) return words.length === 1 ? words[0]:[];
    let result = words[0];
    for(let i = 1; i < words.length; i++){
        if (words[i] < result.length) result = words[i]; 
    }
    return result;
}


var output = findShortestElement(['a', 'two', 'three']);
// output = findShortestElement();
// output = findShortestElement(['a', 'two']);
// output = findShortestElement(['two']);
console.log(output);