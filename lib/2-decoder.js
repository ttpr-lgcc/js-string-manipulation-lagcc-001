'use strict';

var decoder = function(encoded){
  //code your solution here
  let result = encoded.split("").reverse();
  result = result.map(char => {
    if (char === '3') return 'e';
  else if (char === '8') return 'g';
  else if (char === '5') return 's';
  else if (char === '6') return 'b';
  else if (char === '$') return ' ';
  else return char;
  })

  return result.join("");
};

module.exports = decoder;

