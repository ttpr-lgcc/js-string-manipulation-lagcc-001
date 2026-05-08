function decoder(encoded) {
  let decoded = encoded;

  // 1. reverse back
  decoded = decoded.split("").reverse().join("");

  // 2. $ → space
  decoded = decoded.replace(/\$/g, " ");

  // 3. numbers → vowels
  const map = {
    "4": "a",
    "3": "e",
    "1": "i",
    "0": "o",
    "5": "u"
  };

  decoded = decoded
    .split("")
    .map(char => map[char] || char)
    .join("");

  return decoded;
}

module.exports = decoder;