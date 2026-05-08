'use strict';

const encoder = require('./1-encoder');  // remove the extra 'lib/'
const decoder = require('./2-decoder');

const message = "The Great Gatsby";

const encoded = encoder(message);
console.log("Encoded:", encoded);

const decoded = decoder(encoded);
console.log("Decoded:", decoded);