'use strict';

var encoder = function(phrase){
  //code your solution here
 let a = phrase.split("");

 let encoded = a.map(char => {
  if (char === 'e') return '3';
  else if (char === 'g') return '8';
  else if (char === 's') return '5';
  else if (char === 'b') return '6';
  else if (char === ' ') return '$';
  else return char;

 })

 let result = encoded.reverse();

 return result.join("");
};

module.exports = encoder;
