'use strict';

var decoder = function(encoded){
  //code your solution here
  let relation = {
    1: "a",
    5: "e",
    2: "i",
    9: "o",
    3: "z"
  }
  encoded = encoded.split("").reverse().join("");
  encoded = encoded.replaceAll("1", relation[1]).replaceAll("5", relation[5]);
  encoded = encoded.replaceAll("2", relation[2]).replaceAll("9", relation[9]);
  encoded = encoded.replaceAll("3", relation[3]).replaceAll("$", " ");
  return encoded;
};

module.exports = decoder;

