'use strict';

var decoder = function(encoded){
  //code your solution here
  let decode = encoded
    decode = decode.split('').reverse().join('');
    decode = decode
    .replace(/3/g, 'e')
    .replace(/8/g, 'g')
    .replace(/5/g, 's')
    .replace(/6/g, 'b')
    .replace(/\$/g, ' ');

  return decode;
};

//console.log(decoder("dlrow$oll3h"));

module.exports = decoder;

