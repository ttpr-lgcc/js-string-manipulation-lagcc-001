'use strict';

var encoder = function(phrase){
    return phrase
    .replace(/e/gi, '3')
    .replace(/g/gi, '8')
    .replace(/s/gi, '5')
    .replace(/b/gi, '6')
    .replace(/\s/g, '$')
    .split('').reverse().join('');
};

module.exports = encoder;




// 1. change letters to numbers
// => "th3 8r3at 8at56y" 
// 2. replace whitespace with money signs
// => "th3$8r3at$8at56y" 
// 3. reverse the order
// => "y65ta8$ta3r8$3ht"

// e -> 3
// g -> 8
// s -> 5
// b -> 6

// [] -> $

