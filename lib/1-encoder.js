'use strict';

var encoder = function(phrase){
  //code your solution here
  var encoded = phrase;

  encoded = encoded.replace(/a/g, '4');
  encoded = encoded.replace(/e/g, '3');
  encoded = encoded.replace(/i/g, '1');
  encoded = encoded.replace(/o/g, '0');

  encoded =encoded .split('').reverse().join('');

  return encoded;


};

module.exports = encoder;
