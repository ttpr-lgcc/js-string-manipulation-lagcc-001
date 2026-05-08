// 'use strict';

// var decoder = function(encoded){

//   //reverse the string back
//   let decoded = encoded.split('').reverse().join('');

//   //replace $ sign with whitespace
//   decoded = decoded.replace(/\$/g, ' ');

//   //change numbers back into characters
//   decoded = decoded
//     .replace(/3/g, 'e')
//     .replace(/4/g, 'a')
//     .replace(/7/g, 't')
//     .replace(/0/g, 'o');

//   return decoded;
// };



// module.exports = decoder;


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

// const decoded = decoder(encoded);
// console.log("Decoded:", decoded);
// const decoder = require('../lib/2-decoder');


// const decoded = decoder(encoded);
// console.log(decoded); // "the great gatsby"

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



// 'use strict';

// var decoder = function(encoded){
//   // 1. reverse the string back
//   let decoded = encoded.split('').reverse().join('');

//   // 2. replace $ back with spaces
//   decoded = decoded.replace(/\$/g, ' ');

//   // 3. replace numbers back to letters
//   decoded = decoded
//     .replace(/3/g, 'e')
//     .replace(/4/g, 'a')
//     .replace(/7/g, 't')
//     .replace(/0/g, 'o');

//   return decoded;
// };

// module.exports = decoder;