'use strict';

var decoder = function(encoded){
  //code your solution here
  var decoded = encoded.split('').reverse().join('');

  decoded = decoded.replace(/4/g, 'a');
  decoded = decoded.replace(/3/g, 'e');
  decoded = decoded.replace(/1/g, 'i');
  decoded = decoded.replace(/0/g, 'o');

  return decoded;

};

module.exports = decoder;

