'use strict';

var decoder = function(encoded){
  let message = ""
  let unreversed = ""

  for (let i = encoded.length - 1; i >= 0; i--) {
    unreversed += encoded[i]
  }

  for (let i = 0; i < unreversed.length; i++){
    if(unreversed[i] === "$"){
      message += " "
    } else if (unreversed[i] === "3") {
      message += "e"
    } else if (unreversed[i] === "5") {
      message += "s"
    }  else if (unreversed[i] === "6") {
      message += "b"
    } else if (unreversed[i] === "8") {
      message += "g"
    } else {
      message += unreversed[i]
    }
  }
  return message

};

module.exports = decoder;

