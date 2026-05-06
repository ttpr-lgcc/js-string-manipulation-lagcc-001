'use strict';

var encoder = function(phrase){
  //code your solution here
  let relation = {
    a: "1",
    e: "5",
    i: "2",
    o: "9",
    z: "3"
  }
   phrase = phrase.replaceAll("a", relation.a).replaceAll("e", relation.e).replaceAll("i", relation.i);
   phrase = phrase.replaceAll("o", relation.o).replaceAll("z", relation.z);
   phrase = phrase.replaceAll(" ", "$").split("").reverse().join("");
   return phrase;


};

module.exports = encoder;
