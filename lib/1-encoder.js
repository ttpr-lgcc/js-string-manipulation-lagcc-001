'use strict';

var encoder = function(phrase){

  // replace letters
  let encoded = phrase.replace(/a/g, "@");
  encoded = encoded.replace(/e/g, "3");
  encoded = encoded.replace(/o/g, "0");

  // reverse string
  encoded = encoded.split("").reverse().join("");

  return encoded;
};

module.exports = encoder;