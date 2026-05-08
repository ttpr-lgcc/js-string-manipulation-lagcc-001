'use strict';

var decoder = function(encoded){
  let decoded = encoded
    .split('').reverse().join('');  // reverse back
  decoded = decoded.replace(/\$/g, ' ');  // $ → space
  decoded = decoded
    .replace(/3/g, 'e')
    .replace(/8/g, 'g')
    .replace(/5/g, 's')
    .replace(/6/g, 'b');  // numbers back to letters
  return decoded;
};

module.exports = decoder;



// e -> 3
// g -> 8
// s -> 5
// b -> 6

// [] -> $


// 1. reverse back
// => "th3$8r3at$8at56y" 
// 2. replace money signs with whitespace
// => "th3 8r3at 8at56y" 
// 3. change numbers back into letters
// => "the great gatsby"



