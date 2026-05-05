'use strict';

var decoder = function(message) {

  // step 1: reverse the string back
  let decoded = message.split('').reverse().join('');

  // step 2: replace $ back to spaces
  decoded = decoded.replace(/\$/g, ' ');

  // step 3: numbers → letters (reverse mapping of encoder)
  decoded = decoded
    .replace(/4/g, 'a')
    .replace(/3/g, 'e')
    .replace(/8/g, 'g')
    .replace(/6/g, 'b')
    .replace(/5/g, 's');

  return decoded;
};

module.exports = decoder;

