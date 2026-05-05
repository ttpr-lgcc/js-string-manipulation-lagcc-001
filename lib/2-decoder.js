'use strict';

var decoder = function(encoded){
  // reverse: remove every X
  let step1 = phrase.split('X').join('');

  // reverse: replace ##!! with space
  let step2 = step1.replace(/##!!/g, ' ');

  // reverse: swap every pair back
  let step3 = step2.replace(/../g, function(pair) {
    return pair[1] + pair[0];
  });

  // reverse: shift letters back by 3
  let step4 = step3.replace(/[a-z]/g, function(char) {
    return String.fromCharCode(
      ((char.charCodeAt(0) - 97 - 3 + 26) % 26) + 97
    );
  });

  return step4;

};

module.exports = decoder;

