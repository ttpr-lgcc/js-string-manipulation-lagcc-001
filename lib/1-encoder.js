// 'use strict';

// var encoder = function(phrase){
//     return phrase

//     //Replace letters with numbers - g means global
//     .replace(/e/gi, '3')
//     .replace(/g/gi, '8')
//     .replace(/s/gi, '5')
//     .replace(/b/gi, '6')


//     //Replace whitespaces with $ sign - \s means whitespace
//     .replace(/\s/g, '$')

//     //Reverse the string
//     .split('').reverse().join('')

//     //split - turn the string into an array of characters
//     //reverse - reverse the order of the array
//     //join - join the array back into a single string

// };

// module.exports = encoder;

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



// const encoder = require('../lib/1-encoder');

// const message = "the great gatsby";
// const encoded = encoder(message);
// console.log(encoded); // "ybs4g$7483r7$3h7"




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

