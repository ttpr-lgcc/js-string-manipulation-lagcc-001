'use strict';

var encoder = function(phrase){
  //code your solution here
  let str = ""
  for (let i = 0; i < phrase.length; i++){
    if(phrase[i] === " "){
      str += "$"
    } else if (phrase[i] === "e") {
      str += "3"
    } else if (phrase[i] === "s") {
      str += "5"
    }  else if (phrase[i] === "b") {
      str += "6"
    } else if (phrase[i] === "g") {
      str += "8"
    } else {
      str += phrase[i]
    }
  }

  let reversed = ""
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i]
  }


  return reversed
};

module.exports = encoder;
