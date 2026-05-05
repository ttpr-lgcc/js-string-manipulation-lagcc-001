'use strict';

var encoder = function(phrase){
  // step 1: convert letters → numbers
  let encoded = phrase
    .replace(/a/g, '4')
    .replace(/e/g, '3')
    .replace(/g/g, '8')
    .replace(/b/g, '6')
    .replace(/s/g, '5');

  // step 2: replace spaces with $
  encoded = encoded.replace(/ /g, '$');

  // step 3: reverse the string
  encoded = encoded.split('').reverse().join('');

  return encoded;
};

module.exports = encoder;
