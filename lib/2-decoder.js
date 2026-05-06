'use strict';

var decoder = function(encoded){

  // reverse back
  let decoded = encoded.split("").reverse().join("");

  // restore letters
  decoded = decoded.replace(/@/g, "a");
  decoded = decoded.replace(/3/g, "e");
  decoded = decoded.replace(/0/g, "o");

  return decoded;
};

module.exports = decoder;