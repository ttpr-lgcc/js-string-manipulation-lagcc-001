'use strict';

var encoder = function(phrase){
  //code your solution here
  let encode = phrase
  .replace (/e/gi, '3')
  .replace (/g/gi, '8')
  .replace (/s/gi, '5')
  .replace (/b/gi, '6')
  .replace(/ /gi, "$");

  encode = encode.split('').reverse().join('');
 
 return encode;
};

//console.log(encoder("hello World"));


module.exports = encoder;
