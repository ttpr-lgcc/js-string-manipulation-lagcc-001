'use strict';

var encoder = function(phrase){
  
// shift every letter by 3
  let step1 = phrase.toLowerCase().replace(/[a-z]/g, function(char) {
    return String.fromCharCode(
      ((char.charCodeAt(0) - 97 + 3) % 26) + 97
    );
  });

  // swap every pair of characters
  let step2 = step1.replace(/../g, function(pair) {
    return pair[1] + pair[0];
  });

  // replace spaces with ##!!
  let step3 = step2.replace(/ /g, '##!!');

  // inject X between every character
  let step4 = step3.split('').join('X');

  return step4;
};

module.exports = encoder;
