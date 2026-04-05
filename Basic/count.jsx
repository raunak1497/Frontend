let arr = ["a","b","a","c","b","a"];

let freq = {}

for (c of arr){
    freq[c] = (freq[c] || 0)+ 1;
}

console.log(freq)